function CharacterDataSchema() {
  const { NumberField } = foundry.data.fields;

  return {
    kitty: new NumberField({ integer: true, initial: 0 }),
  };
}

export default class CharacterData<
  Schema extends ReturnType<typeof CharacterDataSchema>,
> extends foundry.abstract.TypeDataModel<Schema, Actor.Implementation> {
  static override defineSchema() {
    return CharacterDataSchema();
  }
}

export const ACTORMODELS = {
  character: CharacterData,
};
