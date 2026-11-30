# Plantillas de la integradora: Aplicaciones Web

Estos son los arranques de la integradora. No empiezas de cero: cada
plantilla ya trae funcionando la parte que no se califica, y tu trabajo
es tu dominio.

## Que trae el repositorio

| Carpeta o archivo | Que es |
|---|---|
| `bot-telegram/` | El bot de Telegram que se conecta a tu API. Tu archivo es `LogicaBot.java`: trae un comando resuelto como ejemplo y los demas marcados para que los completes. |
| `api-express/` | El arranque de la API principal en Express: el servidor, el Basic Auth y la conexion a MySQL ya estan, con los patrones marcados. |
| `servicio-auxiliar/` | El arranque del servicio auxiliar en Express: un endpoint con una regla de ejemplo. Este servicio no lleva base de datos. |
| `GUIA-Arranque-Spring.md` | La ruta paso a paso si tu API principal va en Spring Boot. |
| `GUIA-Arranque-Express.md` | La ruta paso a paso si tu API principal va en Express. |

## Como empezar

1. Descarga este repositorio (boton verde Code -> Download ZIP) o clonalo:

```
git clone https://github.com/elielrodriguez03/plantillas-integradora-web.git
```

2. Lee la guia de tu stack, la de Spring o la de Express. Ahi viene el
   orden de trabajo, en ese orden hazlo.
3. El bot es el mismo para todos, uses el stack que uses. Lo unico que
   cambia es la URL de tu API en `ClienteApi.java`.

## Dos reglas de siempre

- `token.txt`, `credenciales.txt` y `.env` nunca se suben a GitHub.
  Ya estan en los .gitignore, no los fuerces.
- Ninguna contrasena escrita en el codigo. Todo va en variables de
  entorno, como en la Unidad 2.
