

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);

  const cpOrigen = searchParams.get('cpOrigen');
  const cpDestino = searchParams.get('cpDestino');
  const provinciaOrigen = searchParams.get('provinciaOrigen');
  const provinciaDestino = searchParams.get('provinciaDestino');

  if (!cpOrigen || !cpDestino || !provinciaOrigen || !provinciaDestino) {
    return new Response('Parámetros faltantes', { status: 400 });
  }

  const apiKey = process.env.X_RAPID_API_KEY;
  if (!apiKey) {
    throw new Error("Falta la variable de entorno X_RAPID_API_KEY");
  }

  const url = `https://correo-argentino1.p.rapidapi.com/calcularPrecio?cpOrigen=${cpOrigen}&cpDestino=${cpDestino}&provinciaOrigen=${provinciaOrigen}&provinciaDestino=${provinciaDestino}&peso=10`;

  const options = {
    method: 'GET',
    headers: {
      'x-rapidapi-key': apiKey,
      'x-rapidapi-host': 'correo-argentino1.p.rapidapi.com'
    }
  };

  try {
    const response = await fetch(url, options);
    const result = await response.text();
    return new Response(result);
  } catch (error) {
    console.error(error);
    return new Response('Error al obtener datos', { status: 500 });
  }
}

