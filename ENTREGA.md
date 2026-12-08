# Registro de entrega — MFuentes Tech Store
## Enlaces
- Código: https://github.com/cotemiau/mfuentes-tech-store
- Aplicación: https://mfuentes-tech-store.netlify.app/
- Verificación web exitosa: https://github.com/cotemiau/mfuentes-tech-store/actions/runs/48138122211
- Compilación Android exitosa: https://github.com/cotemiau/mfuentes-tech-store/actions/runs/48145245491
- APK de prueba (requiere acceso al repositorio): https://github.com/cotemiau/mfuentes-tech-store/actions/runs/48145245491/artifacts/16208163861

## Evidencias y resultados — 8 de diciembre de 2026
- [x] Instalación de dependencias, pruebas unitarias y compilación web en GitHub Actions.
- [x] Catálogo y carrito web: un teclado de $39.990 y dos mouse de $19.990, total $79.970.
- [x] Sesión autenticada y visualización de cuenta en la aplicación web.
- [x] Registro de pedido web: documento visible en la colección orders de Firestore.
- [x] Despliegue Netlify y visualización desde el computador de la estudiante.
- [x] Compilación Android mediante Cordova, JDK 17, Gradle y SDK 34.
- [x] Firma debug verificada con apksigner y APK publicado como artefacto.
- [x] APK instalado y abierto en dispositivo Android según prueba de la estudiante.
- [x] Catálogo y carrito Android: un mouse de $19.990 y audífonos de $34.990, total $54.980.
- [x] Confirmación de registro de pedido en Android con identificador generado.
- [ ] Verificación independiente del documento del pedido Android en Firestore.
- [ ] Prueba de campos vacíos y correo inválido.
- [ ] Prueba de acceso denegado a pedidos de otro usuario.
- [ ] Firebase Storage: integración SDK y reglas preparadas; servicio cloud bloqueado por facturación, sin prueba. Emulador local opcional, aún sin verificar.
- [ ] Confirmar acceso del profesor a Netlify y repositorio privado (o proporcionar ZIP).
- [ ] Firma release solo si el docente exige una distinta de la firma debug verificada.
- [ ] Grabar video y subir entrega a IPLACEX.

No se adjuntan datos personales ni contraseñas. Conservar evidencias con datos ficticios o anonimizados. No se procesan pagos reales.

## Guion de video sugerido (3–5 minutos)
1. Presentar MFuentes y el objetivo de la tienda académica.
2. Mostrar catálogo y carrito; explicar ProductList (componente de clase), ProductCard (componente hijo), props, callback, map y this.setState.
3. Mostrar el formulario, probar campos inválidos, iniciar sesión y registrar un pedido ficticio. Mostrar el documento correspondiente en Firestore sin datos personales.
4. Mostrar Bootstrap responsive y el APK instalado; explicar Cordova, Gradle y la verificación de firma debug en GitHub Actions.
5. Explicar honestamente que Storage requiere facturación: mostrar su integración en código y, si se realiza, la prueba local con emulador; no afirmar que está activo en nube.
6. Mostrar los enlaces y concluir con los aprendizajes sobre componentes, estado, servicios cloud y despliegue.

## Entrega
Descargar el código fuente actualizado de main como ZIP desde GitHub, incluir README y documentación, guardar por separado el APK y el video. Añadir enlaces al entregar. Confirmar las condiciones de acceso para el docente.
