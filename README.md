# MFuentes Tech Store
Proyecto académico de Programación de Componentes — IPLACEX. Tienda demostrativa en español, precios CLP, sin cobros reales.

## Instalación
Node.js 22 y npm. Ejecutar:
```sh
npm install
npm test
npm run dev
npm run build
npm run preview
```
El catálogo y carrito utilizan React, Bootstrap y almacenamiento de sesión. La configuración pública del SDK web de Firebase corresponde al proyecto académico. Las variables VITE_FIREBASE_* permiten reemplazarla. Nunca incluir claves de cuentas de servicio ni contraseñas.

## Firebase
Authentication por correo y contraseña y Firestore (default) habilitados desde la consola. Publicar firestore.rules. Registrar usuario ficticio, iniciar sesión, agregar productos y enviar pedido; comprobar documento en orders. Probar que otros usuarios no pueden leer pedidos ajenos. No usar datos personales reales ni pagos. Los precios enviados por el cliente no son fiables para comercio real.

Storage en nube bloqueado por facturación: VITE_FIREBASE_STORAGE_ENABLED=false por defecto. La integración SDK y reglas están implementadas, pero no verificadas. Si se autoriza facturación y se crea el bucket, publicar storage.rules y establecer VITE_FIREBASE_STORAGE_ENABLED=true antes de compilar. Para pruebas gratuitas se puede utilizar el emulador local según la sección siguiente. No equivale a un servicio de nube activo.

### Emuladores locales opcionales
Instalar Java y ejecutar `npx firebase-tools emulators:start --project demo-mfuentes --only auth,firestore,storage`. En otra terminal establecer VITE_FIREBASE_EMULATORS=true en .env.local y ejecutar npm run dev. No usar este modo en Netlify. Verificar registro, pedido e imagen en la interfaz de emuladores. Esta modalidad aún requiere ejecución y pruebas.

## Netlify
Importar este repositorio privado con autorización de cotemiau, rama main, npm run build, carpeta dist. netlify.toml contiene configuración. Añadir el dominio a Authentication > Settings > Authorized domains si es necesario. Verificar aplicación en PC y móvil.

## Android / Cordova
JDK 17, SDK Android 34, Build Tools 34, Gradle 8.7 y Android Studio. Configurar JAVA_HOME, ANDROID_HOME y PATH.
```sh
npm run build
npm run mobile:prepare
cd mobile
npm install
npx cordova platform add android@13.0.0
npx cordova requirements android
npx cordova build android --debug
```
Si Cordova ya restauró Android, omitir platform add. GitHub Actions incluye flujo manual para compilar APK debug y verificar su firma. El APK suele quedar en platforms/android/app/build/outputs/apk/debug/app-debug.apk. Instalar con adb install -r RUTA_APK y probar en dispositivo.

### Release firmado
Generar clave propia fuera del repositorio:
```sh
keytool -genkeypair -v -keystore mfuentes-release.jks -alias mfuentes -keyalg RSA -keysize 2048 -validity 10000
npx cordova build android --release -- --packageType=apk
zipalign -p -f 4 app-release-unsigned.apk app-aligned.apk
apksigner sign --ks mfuentes-release.jks --ks-key-alias mfuentes --out MFuentes.apk app-aligned.apk
apksigner verify --verbose MFuentes.apk
adb install -r MFuentes.apk
```
Ajustar rutas al SDK y APK real. No compartir clave ni contraseña. La firma debug no sustituye la release. Si se cambia la firma puede ser necesario desinstalar la versión anterior (borra datos locales).

## Correspondencia con el examen
1. ProductList: clase, state, this.setState, map; ProductCard: props y callback; Cart.
2. OrderForm: react-simple-validator y Firestore addDoc.
3. Bootstrap, Account: Auth y Storage, Cordova, instrucciones de APK.
El enrutamiento utiliza HashRouter para compatibilidad con WebView. Ver ENTREGA.md para evidencias. No se declaran pruebas de integración, despliegue ni APK que no se hayan ejecutado.
