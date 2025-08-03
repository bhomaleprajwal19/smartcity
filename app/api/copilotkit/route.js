const { 
    CopilotRuntime, 
    OpenAIAdapter, 
    copilotRuntimeNextJSAppRouterEndpoint 
  } = require('@copilotkit/runtime');
  
  const serviceAdapter = new OpenAIAdapter({
    model: 'gpt-3.5-turbo', // Correct model name
  });
  const runtime = new CopilotRuntime();
  
  export const POST = async function (req) {
    const { handleRequest } = copilotRuntimeNextJSAppRouterEndpoint({
      runtime,
      serviceAdapter,
      endpoint: '/api/copilotkit',
    });
  
    return handleRequest(req);
  };
  