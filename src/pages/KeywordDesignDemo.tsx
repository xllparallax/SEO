import {
  KeywordDisplayOption1,
  KeywordDisplayOption2,
  KeywordDisplayOption3,
  KeywordDisplayOption4,
  KeywordDisplayOption5,
  KeywordDisplayOption6,
  KeywordDisplayOption7,
  KeywordDisplayOption8,
  KeywordDisplayOption9,
  KeywordDisplayOption10,
  KeywordDisplayOption11,
  KeywordDisplayOption12,
  KeywordDisplayOption13,
  KeywordDisplayOption14,
  KeywordDisplayOption15,
} from "../components/KeywordDesignOptions";

export default function KeywordDesignDemo() {
  const sampleKeywords = [
    { text: "recetas saludables", volume: 45000 },
    { text: "smartphone 2024", volume: 85000 },
    { text: "moda sostenible", volume: 18000 },
    { text: "licuadora vitamix", volume: 15000 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-6xl mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">
            Opciones de Diseño para Keywords
          </h1>
          <p className="text-gray-600">
            Explora diferentes estilos para mostrar keywords en las cartas de
            contenido
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {/* Opción 1: Diseño Elegante con Gradiente */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 1: Elegante con Gradiente
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption1
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Opción 2: Diseño Minimalista con Ícono */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 2: Minimalista con Ícono
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption2
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Opción 3: Diseño con Barra de Progreso */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 3: Con Barra de Progreso
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption3
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Opción 4: Diseño Compacto con Trending */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 4: Compacto con Trending
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption4
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Opción 5: Diseño Tipo Card Pequeño */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 5: Card Pequeño
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption5
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Opción 6: Diseño Horizontal Compacto */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 6: Horizontal Compacto
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption6
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Opción 7: Diseño con Badge y Volumen Separado */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 7: Badge y Volumen Separado
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption7
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Opción 8: Diseño Ultra Minimalista */}
          <div className="bg-white rounded-lg border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Opción 8: Ultra Minimalista
            </h3>
            <div className="space-y-4">
              {sampleKeywords.map((keyword, index) => (
                <div
                  key={index}
                  className="bg-white border border-gray-200 rounded-lg p-4"
                >
                  <div className="text-sm font-medium text-gray-900 mb-2">
                    Carta de Contenido
                  </div>
                  <p className="text-gray-600 text-xs mb-3">
                    Descripción del contenido aquí...
                  </p>
                  <KeywordDisplayOption8
                    keywordText={keyword.text}
                    keywordVolume={keyword.volume}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Nuevas Opciones 9-15 */}
        <div className="mt-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Nuevas Opciones de Diseño
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* Opción 9: Diseño con Estrellas y Rating */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Opción 9: Con Estrellas y Rating
              </h3>
              <div className="space-y-4">
                {sampleKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="text-sm font-medium text-gray-900 mb-2">
                      Carta de Contenido
                    </div>
                    <p className="text-gray-600 text-xs mb-3">
                      Descripción del contenido aquí...
                    </p>
                    <KeywordDisplayOption9
                      keywordText={keyword.text}
                      keywordVolume={keyword.volume}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Opción 10: Diseño Tipo Badge con Indicador de Potencia */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Opción 10: Badge con Potencia
              </h3>
              <div className="space-y-4">
                {sampleKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="text-sm font-medium text-gray-900 mb-2">
                      Carta de Contenido
                    </div>
                    <p className="text-gray-600 text-xs mb-3">
                      Descripción del contenido aquí...
                    </p>
                    <KeywordDisplayOption10
                      keywordText={keyword.text}
                      keywordVolume={keyword.volume}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Opción 11: Diseño con Icono de Actividad */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Opción 11: Con Icono de Actividad
              </h3>
              <div className="space-y-4">
                {sampleKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="text-sm font-medium text-gray-900 mb-2">
                      Carta de Contenido
                    </div>
                    <p className="text-gray-600 text-xs mb-3">
                      Descripción del contenido aquí...
                    </p>
                    <KeywordDisplayOption11
                      keywordText={keyword.text}
                      keywordVolume={keyword.volume}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Opción 12: Diseño con Barra de Métricas */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Opción 12: Con Barra de Métricas
              </h3>
              <div className="space-y-4">
                {sampleKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="text-sm font-medium text-gray-900 mb-2">
                      Carta de Contenido
                    </div>
                    <p className="text-gray-600 text-xs mb-3">
                      Descripción del contenido aquí...
                    </p>
                    <KeywordDisplayOption12
                      keywordText={keyword.text}
                      keywordVolume={keyword.volume}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Opción 13: Diseño con Medalla y Ranking */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Opción 13: Con Medalla y Ranking
              </h3>
              <div className="space-y-4">
                {sampleKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="text-sm font-medium text-gray-900 mb-2">
                      Carta de Contenido
                    </div>
                    <p className="text-gray-600 text-xs mb-3">
                      Descripción del contenido aquí...
                    </p>
                    <KeywordDisplayOption13
                      keywordText={keyword.text}
                      keywordVolume={keyword.volume}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Opción 14: Diseño con Chip Moderno */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Opción 14: Chip Moderno
              </h3>
              <div className="space-y-4">
                {sampleKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="text-sm font-medium text-gray-900 mb-2">
                      Carta de Contenido
                    </div>
                    <p className="text-gray-600 text-xs mb-3">
                      Descripción del contenido aquí...
                    </p>
                    <KeywordDisplayOption14
                      keywordText={keyword.text}
                      keywordVolume={keyword.volume}
                    />
                  </div>
                ))}
              </div>
            </div>

            {/* Opción 15: Diseño con Indicador de Tendencia */}
            <div className="bg-white rounded-lg border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Opción 15: Con Indicador de Tendencia
              </h3>
              <div className="space-y-4">
                {sampleKeywords.map((keyword, index) => (
                  <div
                    key={index}
                    className="bg-white border border-gray-200 rounded-lg p-4"
                  >
                    <div className="text-sm font-medium text-gray-900 mb-2">
                      Carta de Contenido
                    </div>
                    <p className="text-gray-600 text-xs mb-3">
                      Descripción del contenido aquí...
                    </p>
                    <KeywordDisplayOption15
                      keywordText={keyword.text}
                      keywordVolume={keyword.volume}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Instrucciones */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">
            ¿Cómo elegir tu diseño favorito?
          </h3>
          <p className="text-blue-800 text-sm mb-4">
            Revisa cada opción y considera:
          </p>
          <ul className="text-blue-800 text-sm space-y-1">
            <li>
              • <strong>Consistencia:</strong> ¿Se integra bien con el diseño
              actual?
            </li>
            <li>
              • <strong>Legibilidad:</strong> ¿Es fácil de leer y entender?
            </li>
            <li>
              • <strong>Espacio:</strong> ¿No ocupa demasiado espacio en las
              cartas?
            </li>
            <li>
              • <strong>Jerarquía visual:</strong> ¿La keyword se destaca
              apropiadamente?
            </li>
            <li>
              • <strong>Información:</strong> ¿Muestra la información importante
              claramente?
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
