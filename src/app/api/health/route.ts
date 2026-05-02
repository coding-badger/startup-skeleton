import { missingEnvKeys, readServerEnv } from "@/lib/env";

export const dynamic = "force-dynamic";

const noStoreHeaders = {
  "Cache-Control": "no-store",
};

export async function GET() {
  const missingEnvironment = missingEnvKeys(process.env);

  if (missingEnvironment.length > 0) {
    return Response.json(
      {
        status: "error",
        service: "startup-skeleton",
        checkedAt: new Date().toISOString(),
        missingEnvironment,
      },
      {
        status: 503,
        headers: noStoreHeaders,
      },
    );
  }

  const env = readServerEnv();

  return Response.json(
    {
      status: "ok",
      service: "startup-skeleton",
      checkedAt: new Date().toISOString(),
      environment: {
        appUrl: env.appUrl,
        supabaseUrl: env.supabaseUrl,
        polarServer: env.polarServer,
        billingProductConfigured: Boolean(env.polarDefaultProductId),
      },
    },
    {
      headers: noStoreHeaders,
    },
  );
}
