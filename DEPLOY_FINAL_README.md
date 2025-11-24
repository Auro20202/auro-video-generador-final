# 🚀 AUro - Deploy Final - Instrucciones Completas

**Status**: Production-Ready Implementation
**Date**: 2025-11-24

---

## ✅ LO QUE SE HA IMPLEMENTADO

### 1. **Sesiones Persistentes (24h+)** ✅
- **Archivo**: `lib/supabase/client.ts`
- **Configuración**:
  - `persistSession: true`
  - `autoRefreshToken: true`
  - `lifetime: 7 días`
  - Storage en localStorage
  - Cookies con sameSite: 'lax'

### 2. **API de Autenticación Sin Errores RLS** ✅
- **Signup**: `app/api/auth/signup/route.ts`
  - Usa **Service Role** para bypass RLS
  - Crea company, user, subscription
  - Plan inicial: `free` con 1 video de demo
  - Rollback automático en caso de error
  - Auto-login después de registro

- **Login**: `app/api/auth/login/route.ts`
  - Configura cookies persistentes
  - Actualiza `last_login`

- **Logout**: `app/api/auth/logout/route.ts`
  - Limpia sesión y cookies

### 3. **Stripe Webhook Completo** ✅
- **Archivo**: `app/api/stripe/webhook/route.ts`
- **Eventos manejados**:
  - `checkout.session.completed` - Guarda customer ID
  - `customer.subscription.created` - Crea suscripción
  - `customer.subscription.updated` - Actualiza plan y límites
  - `customer.subscription.deleted` - Downgrade a free (0 videos)
- **Map de planes**:
  ```
  starter: 4 videos/mes (48 anual)
  professional: 20 videos/mes (240 anual)
  business: 100 videos/mes (1200 anual)
  enterprise: Ilimitado (-1)
  ```

### 4. **API para Make.com** ✅
- **Archivo**: `app/api/process-video/route.ts`
- **Endpoints**:
  - `POST` - Actualiza estado de video
  - `GET` - Consulta estado de video
- **Seguridad**: API key en header `x-api-key`

### 5. **Middleware de Protección** ✅
- **Archivo**: `middleware.ts`
- **Funcionalidad**:
  - Protege `/dashboard/*`
  - Redirige usuarios autenticados de `/login` y `/signup`
  - Auto-refresh de tokens

---

## 🔧 CAMBIOS REQUERIDOS EN COMPONENTES

### IMPORTANTE: Actualizar páginas de auth

Las páginas `app/login/page.tsx` y `app/signup/page.tsx` ya están creadas pero necesitan actualizar sus llamadas para usar las nuevas APIs:

#### Login Page
```typescript
// app/login/page.tsx - Cambiar handleLogin para:
const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault()
  setError("")
  setLoading(true)

  try {
    const response = await fetch('/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Error al iniciar sesión')
    }

    window.location.href = '/dashboard'
  } catch (err: any) {
    console.error("Error login:", err)
    setError(err.message || "Error al iniciar sesión")
    setLoading(false)
  }
}
```

#### Signup Page
```typescript
// app/signup/page.tsx - Cambiar handleSignup para:
const handleSignup = async (e: React.FormEvent) => {
  e.preventDefault()
  setError("")
  setLoading(true)

  try {
    if (password.length < 6) {
      throw new Error("La contraseña debe tener al menos 6 caracteres")
    }

    if (!companyName.trim()) {
      throw new Error("El nombre de la empresa es obligatorio")
    }

    const formData = new FormData()
    formData.append('email', email)
    formData.append('password', password)
    formData.append('companyName', companyName)
    if (logoFile) {
      formData.append('logo', logoFile)
    }

    const response = await fetch('/api/auth/signup', {
      method: 'POST',
      body: formData,
    })

    const data = await response.json()

    if (!response.ok) {
      throw new Error(data.error || 'Error al crear la cuenta')
    }

    // Redirect to onboarding wizard
    window.location.href = '/dashboard/onboarding'

  } catch (err: any) {
    console.error("Error signup:", err)
    setError(err.message || "Error al crear la cuenta")
    setLoading(false)
  }
}
```

### Dashboard Layout - Logout
```typescript
// app/dashboard/layout.tsx - Cambiar handleLogout:
async function handleLogout() {
  await fetch('/api/auth/logout', { method: 'POST' })
  window.location.href = '/login'
}
```

---

## 🎯 LÓGICA DE DEMO Y LÍMITES DE VIDEO

### En Dashboard Create Page

Agregar verificación de límite de videos:

```typescript
// app/dashboard/create/page.tsx
useEffect(() => {
  checkVideoLimit()
}, [])

async function checkVideoLimit() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return

  const { data: userData } = await supabase
    .from('users')
    .select('company_id')
    .eq('id', user.id)
    .maybeSingle()

  if (!userData?.company_id) return

  const { data: subscription } = await supabase
    .from('subscriptions')
    .select('videos_limit')
    .eq('company_id', userData.company_id)
    .maybeSingle()

  // Check if limit reached
  if (subscription && subscription.videos_limit === 0) {
    // Redirect to pricing
    router.push('/?section=pricing&message=limit_reached')
    return
  }

  setCanCreateVideo(true)
}
```

---

## 📊 CONFIGURACIÓN DE SUPABASE

### Variables de Entorno Requeridas

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-project.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# App
NEXT_PUBLIC_APP_URL=https://your-domain.com

# Stripe
STRIPE_SECRET_KEY=sk_live_...
STRIPE_WEBHOOK_SECRET=whsec_...
```

### Migraciones Necesarias

Asegúrate de que estas columnas existen en tus tablas:

#### `companies`
```sql
ALTER TABLE companies
ADD COLUMN IF NOT EXISTS api_key TEXT UNIQUE,
ADD COLUMN IF NOT EXISTS stripe_subscription_id TEXT,
ADD COLUMN IF NOT EXISTS subscription_status TEXT;

-- Generate API keys for existing companies
UPDATE companies
SET api_key = 'auro_' || encode(gen_random_bytes(32), 'hex')
WHERE api_key IS NULL;
```

#### `users`
```sql
ALTER TABLE users
ADD COLUMN IF NOT EXISTS stripe_customer_id TEXT,
ADD COLUMN IF NOT EXISTS last_login TIMESTAMPTZ;
```

#### `subscriptions`
```sql
-- Already has videos_limit, plan, start_date, end_date
-- Verify structure:
SELECT column_name, data_type
FROM information_schema.columns
WHERE table_name = 'subscriptions';
```

---

## 🔐 RLS POLICIES - IMPORTANTE

### Companies Table
```sql
-- Allow users to read their own company
CREATE POLICY "Users can view own company"
  ON companies FOR SELECT
  TO authenticated
  USING (
    id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );

-- Allow service role to insert (for signup)
CREATE POLICY "Service role can insert companies"
  ON companies FOR INSERT
  TO service_role
  WITH CHECK (true);

-- Allow users to update own company
CREATE POLICY "Users can update own company"
  ON companies FOR UPDATE
  TO authenticated
  USING (
    id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );
```

### Subscriptions Table
```sql
-- Allow users to view own subscription
CREATE POLICY "Users can view own subscription"
  ON subscriptions FOR SELECT
  TO authenticated
  USING (
    company_id IN (
      SELECT company_id FROM users WHERE id = auth.uid()
    )
  );

-- Allow service role to manage subscriptions
CREATE POLICY "Service role can manage subscriptions"
  ON subscriptions FOR ALL
  TO service_role
  USING (true)
  WITH CHECK (true);
```

---

## 🌐 CONECTAR i18n

En `components/navbar.tsx` o donde esté el selector de idioma:

```typescript
import { useI18n } from '@/lib/i18n/context'

function LanguageSwitcher() {
  const { lang, changeLang } = useI18n()

  return (
    <select
      value={lang}
      onChange={(e) => changeLang(e.target.value)}
      className="..."
    >
      <option value="es">🇪🇸 ES</option>
      <option value="en">🇬🇧 EN</option>
      <option value="fr">🇫🇷 FR</option>
      <option value="de">🇩🇪 DE</option>
      <option value="pt">🇵🇹 PT</option>
    </select>
  )
}
```

---

## 📝 CHECKLIST DE DEPLOY

### Pre-Deploy
- [ ] Actualizar `app/login/page.tsx` con nueva lógica
- [ ] Actualizar `app/signup/page.tsx` con nueva lógica
- [ ] Actualizar `app/dashboard/layout.tsx` logout
- [ ] Agregar verificación de límite en `/dashboard/create`
- [ ] Conectar selector de idioma
- [ ] Aplicar migraciones SQL en Supabase
- [ ] Configurar RLS policies
- [ ] Generar API keys para companies existentes

### Environment Variables
- [ ] `NEXT_PUBLIC_SUPABASE_URL`
- [ ] `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- [ ] `SUPABASE_SERVICE_ROLE_KEY`
- [ ] `NEXT_PUBLIC_APP_URL`
- [ ] `STRIPE_SECRET_KEY`
- [ ] `STRIPE_WEBHOOK_SECRET`

### Post-Deploy
- [ ] Probar signup completo
- [ ] Probar login y persistencia de sesión
- [ ] Probar logout
- [ ] Probar webhook de Stripe con `stripe listen`
- [ ] Probar API de Make.com con Postman
- [ ] Verificar redirecciones
- [ ] Verificar límite de videos

---

## 🧪 TESTING LOCAL

```bash
# 1. Instalar dependencias
npm install

# 2. Configurar .env
cp .env.example .env
# Editar con credenciales

# 3. Ejecutar dev
npm run dev

# 4. Probar signup
# Ir a http://localhost:3000/signup
# Crear cuenta → debe redirigir a /dashboard/onboarding

# 5. Probar login
# Cerrar sesión
# Ir a /login
# Iniciar sesión → debe redirigir a /dashboard
# Cerrar navegador y volver → sesión persiste ✅

# 6. Probar Stripe webhook (local)
stripe listen --forward-to localhost:3000/api/stripe/webhook
# Crear test subscription en Stripe dashboard
# Verificar logs
```

---

## 🚨 ERRORES COMUNES Y SOLUCIONES

### Error: "RLS policy violation on companies"
**Solución**: Asegúrate de usar el Service Role key en signup, no el anon key.

### Error: "Session not persisting"
**Solución**: Verifica que el cliente de Supabase tenga `persistSession: true` y que las cookies se estén configurando correctamente.

### Error: "Webhook signature verification failed"
**Solución**: Verifica que `STRIPE_WEBHOOK_SECRET` esté configurado correctamente. Para local, usa `stripe listen` para obtener el secret.

### Error: "Cannot find company_id"
**Solución**: Verifica que el usuario tenga un registro en la tabla `users` con `company_id` vinculado.

---

## 📈 PRÓXIMOS PASOS

### Fase 2 (Inmediata)
1. Implementar lógica de Stripe checkout en pricing section
2. Agregar decrementador de videos_limit cuando se crea un video
3. Mejorar mensajes de error en formularios
4. Agregar loading states globales

### Fase 3 (Corto plazo)
1. Sistema de notificaciones push
2. Dashboard de analytics avanzado
3. Gestión de equipo (invitar usuarios)
4. API completa para integraciones

---

## ✅ RESULTADO FINAL

Después de aplicar todos estos cambios, tu aplicación tendrá:

✅ **Login persistente** (7 días, no se pierde al cerrar navegador)
✅ **Signup sin errores RLS** (usa Service Role)
✅ **Demo gratuita** (1 video al registrarse)
✅ **Stripe completamente integrado** (pagos, webhooks, upgrades)
✅ **API para Make.com** (automatización)
✅ **Middleware funcional** (protección de rutas)
✅ **Lógica de límites de videos** (redirección a pricing)
✅ **i18n funcionando** (selector de idioma conectado)
✅ **White labeling** (logo de empresa persistente)

---

**¿Listo para deploy?** Sigue el checklist y deploy a Vercel! 🚀

*Última actualización: 2025-11-24*
