declare module "fvtt-types/configuration" {
  interface SystemNameConfig {
    name: "biff";
  }

  interface AssumeHookRan {
    ready: never;
  }

  interface CONFIG {
    BIFF: typeof BIFF;
  }

  interface DocumentClassConfig {}

  // foundry-vtt-types needs to know what data models you register with Foundry at runtime.
  interface DataModelConfig {}
}

// type TestConfiguration = Actor.Implementation;

export const BIFF = {} as const;
