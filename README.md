# 🍕 Menú Digital Multi-Restaurante

Sistema SaaS de menú digital con carrito de compras y envío automático por WhatsApp.

## 🚀 Características

- ✅ Multi-restaurante con rutas dinámicas
- ✅ Menú digital con imágenes de productos
- ✅ Carrito de compras interactivo
- ✅ Cálculo automático de totales
- ✅ Envío de pedido por WhatsApp
- ✅ Diseño responsive y moderno
- ✅ Sin backend ni base de datos
- ✅ Datos mockeados en archivo local

## 🛠️ Tecnologías

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (iconos)

## 📦 Instalación

```bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Construir para producción
npm run build
npm start
```

## 🌐 Uso

1. Abre http://localhost:3000
2. Selecciona un restaurante
3. Agrega productos al carrito
4. Haz clic en "Enviar por WhatsApp"
5. Se abrirá WhatsApp con el pedido formateado

## 📁 Estructura del Proyecto

```
saas-menu-digital/
├── app/
│   ├── [restaurant]/
│   │   └── page.tsx          # Página dinámica del restaurante
│   ├── layout.tsx             # Layout principal
│   ├── page.tsx               # Página de inicio
│   └── globals.css            # Estilos globales
├── data/
│   ├── restaurants.ts         # Datos mockeados
│   └── types.ts               # Tipos TypeScript
├── public/
├── next.config.js
├── tailwind.config.js
├── tsconfig.json
└── package.json
```

## 🎨 Personalización

### Agregar un nuevo restaurante

Edita `data/restaurants.ts`:

```typescript
{
  id: 'mi-restaurante',
  name: 'Mi Restaurante',
  description: 'Descripción del restaurante',
  category: 'Tipo de comida',
  whatsapp: '5491123456789', // Formato internacional
  currency: 'ARS',
  products: [
    {
      id: 'prod-1',
      name: 'Producto 1',
      description: 'Descripción del producto',
      price: 1000,
      image: 'https://...',
      category: 'Categoría',
    },
  ],
}
```

### Cambiar colores

Edita `tailwind.config.js` en la sección `theme.extend.colors.primary`.

## 📱 Formato de WhatsApp

El mensaje se envía con el siguiente formato:

```
🛒 *Nuevo Pedido - [Nombre Restaurante]*

• Producto 1 x2 - $2000
• Producto 2 x1 - $1500

*Total: $3500*

¡Gracias!
```

## 🔗 Rutas

- `/` - Listado de restaurantes
- `/[restaurant]` - Menú del restaurante específico

Ejemplo: `/la-pizzeria`, `/burger-house`, `/sushi-bar`

## 📄 Licencia

MIT

---

Desarrollado con ❤️ usando Next.js 14 y Tailwind CSS
