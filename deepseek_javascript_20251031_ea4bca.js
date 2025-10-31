export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  
  // حماية الصفحات الإدارية
  if (url.pathname.startsWith('/admin')) {
    const auth = request.headers.get('Authorization');
    
    if (!auth || !await validateAuth(auth)) {
      return new Response('Authentication required', {
        status: 401,
        headers: {
          'WWW-Authenticate': 'Basic realm="Admin Access"'
        }
      });
    }
  }
  
  return await context.next();
}

async function validateAuth(authHeader) {
  // التحقق من كلمة المرور
  const expected = btoa('admin:your-password');
  return authHeader === `Basic ${expected}`;
}