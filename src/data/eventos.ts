/**
 * Marca um link ou botão para o Umami contar os cliques.
 * Exemplo: <a {...evento("WhatsApp", { local: "topo" })}>
 */
export const evento = (name: string, details: Record<string, string> = {}) => ({
  "data-umami-event": name,
  ...Object.fromEntries(
    Object.entries(details).map(([key, value]) => [`data-umami-event-${key}`, value]),
  ),
});
