package bot;

// ============================================================
//  ClienteApi.java  ->  EL AYUDANTE QUE HABLA CON LA API
//  Esta clase hace las peticiones HTTP al servicio principal.
//  LogicaBot no sabe nada de HTTP: solo le pide cosas a esta
//  clase y recibe el texto JSON que la API respondio.
//
//  Metodos:
//    get(ruta)          -> peticion GET, devuelve el JSON en texto.
//                          Si la API responde 404, devuelve null.
//    post(ruta, json)   -> peticion POST con Basic Auth, devuelve
//                          el codigo de estado (201, 400, 401...).
//
//  Las credenciales del Basic Auth se leen del archivo
//  credenciales.txt, con este formato en UNA linea:
//      usuario:contrasena
//  Ese archivo NO se sube a GitHub (esta en .gitignore),
//  igual que token.txt.
// ============================================================

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.file.Files;
import java.nio.file.Path;
import java.util.Base64;

public class ClienteApi {

    // -> LA LINEA QUE CAMBIAS: la URL de TU api.
    //    En local es localhost. Ya desplegada, aqui va la de Railway.
    public static final String URL_BASE = "http://localhost:3000";

    private final HttpClient cliente = HttpClient.newHttpClient();

    public String get(String ruta) throws IOException, InterruptedException {
        HttpRequest peticion = HttpRequest.newBuilder()
                .uri(URI.create(URL_BASE + ruta))
                .GET()
                .build();

        HttpResponse<String> respuesta = cliente.send(peticion, HttpResponse.BodyHandlers.ofString());

        if (respuesta.statusCode() == 404) {
            return null;
        }
        if (respuesta.statusCode() != 200) {
            throw new IOException("La API respondio con estado " + respuesta.statusCode());
        }
        return respuesta.body();
    }

    public int post(String ruta, String json) throws IOException, InterruptedException {
        String credenciales = Files.readString(Path.of("credenciales.txt")).trim();
        String basic = Base64.getEncoder().encodeToString(credenciales.getBytes());

        HttpRequest peticion = HttpRequest.newBuilder()
                .uri(URI.create(URL_BASE + ruta))
                .header("Content-Type", "application/json")
                .header("Authorization", "Basic " + basic)
                .POST(HttpRequest.BodyPublishers.ofString(json))
                .build();

        HttpResponse<String> respuesta = cliente.send(peticion, HttpResponse.BodyHandlers.ofString());
        return respuesta.statusCode();
    }
}
