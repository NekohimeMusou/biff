import type CharacterData from "../data-models/character";
import type BiffActor from "../documents/actor";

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

  interface DocumentClassConfig {
    Actor: typeof BiffActor<Actor.ConfiguredSubType>;
  }

  // foundry-vtt-types needs to know what data models you register with Foundry at runtime.
  interface DataModelConfig {
    Actor: {
      character: typeof CharacterData;
    };
  }

  interface ConfiguredActor<SubType extends Actor.SubType> {
    document: BiffActor<SubType & Actor.ConfiguredSubType>;
  }
}

// currently `BiffActor<"character">`
// type TestConfiguration = Actor.Implementation;

export const BIFF = {} as const;
