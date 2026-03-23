import { ACTORMODELS } from "./data-models/character";
import BiffActor from "./documents/actor";
import BiffCharacterSheet from "./sheets/actor-sheet";

Hooks.once("ready", () => {
  console.log("BIFF | Initializing Biff");

  registerDataModels();
  registerDocumentClasses();
  registerDocumentSheets();
});

function registerDataModels() {
  CONFIG.Actor.dataModels = ACTORMODELS;
}

function registerDocumentClasses() {
  CONFIG.Actor.documentClass = BiffActor;
}

function registerDocumentSheets() {
  const { Actors } = foundry.documents.collections;

  Actors.unregisterSheet("core", foundry.applications.sheets.ActorSheetV2);
  Actors.registerSheet("biff", BiffCharacterSheet, {
    label: "BIFF.sheets.character",
    makeDefault: true,
  });
}
