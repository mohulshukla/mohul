export async function POST(request: Request) {
  const { passcode } = await request.json();
  if (typeof passcode !== 'string' || passcode.trim() === '') {
    return new Response(JSON.stringify({ valid: false, error: 'Passcode required.' }), {
      status: 400,
      headers: { 'Content-Type': 'application/json' },
    });
  }
  if (passcode.trim() === 'MohulMode') {
    return new Response(JSON.stringify({ valid: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  } else {
    return new Response(JSON.stringify({ valid: false }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }
} 