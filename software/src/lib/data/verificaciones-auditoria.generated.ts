// AUTO-GENERADO por scripts/verificar-brechas-auditoria.mjs
// NO EDITAR A MANO. Para regenerar: npm run verificar-brechas-auditoria
//
// Tres verificaciones automatizadas sobre URLs oficiales marcadas por la
// auditoría manual del 2026-05-12 como "a verificar":
//   1) Concejo: ¿la página de concejales actuales refleja la jura del 03-mar-2026?
//   2) Boletín Oficial: ¿cuál es el último mes publicado en las 3 plataformas?
//   3) Farmacias de turno: ¿hay cronograma para el mes en curso?
//
// Última sincronización: 2026-12-03T10:56:33.218Z
//
// Política de honestidad: si una verificación no puede determinar el estado
// con evidencia textual del HTML servido, el resultado es "indeterminado"
// (no "ok"). Se prefiere honestidad informativa a falsa precisión.

export type ResultadoVerificacion =
  | "ok"
  | "alerta"
  | "desactualizado"
  | "indeterminado"
  | "error";

export type VerificacionAuditoria = {
  /** Identificador estable de la verificación. */
  id: string;
  /** ID de la brecha del dataset `brechas` con la que se correlaciona. */
  brechaIdRelacionada?: string;
  /** URL(s) verificada(s). Para verificación multi-URL, separadas por " | ". */
  url: string;
  /** Código HTTP del primer fetch (0 si timeout/red). */
  estadoHttp: number;
  /** Fecha-hora ISO de la verificación. */
  fechaVerificacion: string;
  /** Veredicto categórico. */
  resultado: ResultadoVerificacion;
  /** Hallazgos textuales concretos, sin parafraseo. */
  hallazgos: string[];
  /** Metadata estructurada adicional (composición detectada, plataformas, etc.). */
  meta: Record<string, unknown>;
};

export const verificacionesAuditoria: VerificacionAuditoria[] = [
  {
    "id": "concejales-actuales",
    "brechaIdRelacionada": "con-cv-concejales-incompletos",
    "url": "https://concejosunchales.gob.ar/concejales-actuales.aspx",
    "estadoHttp": 200,
    "fechaVerificacion": "2026-12-03T10:56:28.275Z",
    "resultado": "ok",
    "hallazgos": [
      "6 de 6 apellidos vigentes detectados en el HTML: Delmastro, Nicolau, Cattaneo, Astor, Torriri, Balduino.",
      "0 de 3 apellidos cesados todavía aparecen en el HTML: ninguno.",
      "Los 6 apellidos vigentes aparecen y ningún cesado figura: composición consistente con jura 03-mar-2026."
    ],
    "meta": {
      "concejalesVigentesDetectados": [
        "Delmastro",
        "Nicolau",
        "Cattaneo",
        "Astor",
        "Torriri",
        "Balduino"
      ],
      "concejalesCesadosDetectados": []
    }
  },
  {
    "id": "boletin-oficial",
    "brechaIdRelacionada": "pre-boletin-oficial-municipal",
    "url": "https://sunchales.gob.ar/boletines-oficiales | https://sunchales.miportal.ar/digesto | https://boletinoficial.sunchales.gob.ar/",
    "estadoHttp": 404,
    "fechaVerificacion": "2026-12-03T10:56:31.850Z",
    "resultado": "indeterminado",
    "hallazgos": [
      "[drupal-legacy] HTTP 404 Not Found (HTTP 404)",
      "[miportal] No se encontró ningún par (mes, año) parseable en el HTML. (HTTP 200)",
      "[subdominio] HTTP 0 fetch failed (HTTP 0)",
      "Ninguna de las 3 plataformas devolvió HTML con par (mes, año) parseable."
    ],
    "meta": {
      "plataformas": [
        {
          "plataforma": "drupal-legacy",
          "url": "https://sunchales.gob.ar/boletines-oficiales",
          "estadoHttp": 404,
          "estado": "error",
          "razon": "HTTP 404 Not Found",
          "ultimoMesAnio": null
        },
        {
          "plataforma": "miportal",
          "url": "https://sunchales.miportal.ar/digesto",
          "estadoHttp": 200,
          "estado": "indeterminado",
          "razon": "No se encontró ningún par (mes, año) parseable en el HTML.",
          "ultimoMesAnio": null
        },
        {
          "plataforma": "subdominio",
          "url": "https://boletinoficial.sunchales.gob.ar/",
          "estadoHttp": 0,
          "estado": "error",
          "razon": "HTTP 0 fetch failed",
          "ultimoMesAnio": null
        }
      ],
      "masReciente": null
    }
  },
  {
    "id": "farmacias-turno",
    "brechaIdRelacionada": "sal-farmacias-turno-desactualizado",
    "url": "https://sunchales.gob.ar/farmacias-de-turno/",
    "estadoHttp": 404,
    "fechaVerificacion": "2026-12-03T10:56:33.218Z",
    "resultado": "error",
    "hallazgos": [
      "No se pudo acceder a la página: HTTP 404 Not Found."
    ],
    "meta": {}
  }
];

export const verificacionesAuditoriaMeta = {
  sincronizadoEl: "2026-12-03T10:56:33.218Z",
  total: 3,
  resultadosPorTipo: {
    ok: 1,
    desactualizado: 0,
    indeterminado: 1,
    error: 1,
  },
} as const;

/** Búsqueda por id de la verificación correlacionada a una brecha. */
export function verificacionPorBrechaId(
  brechaId: string
): VerificacionAuditoria | undefined {
  return verificacionesAuditoria.find(
    (v) => v.brechaIdRelacionada === brechaId
  );
}
