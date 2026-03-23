import { BIFF } from "../config/configuration";
import ApplicationV2 = foundry.applications.api.ApplicationV2;
import ActorSheetV2 = foundry.applications.sheets.ActorSheetV2;
import HandlebarsApplicationMixin = foundry.applications.api.HandlebarsApplicationMixin;
import type BiffActor from "../documents/actor";
import type { DeepPartial } from "fvtt-types/utils";

interface _RenderContext extends ActorSheetV2.RenderContext {
  BIFF: typeof BIFF;
  user: User;
  actor: BiffActor;
  system: BiffActor["system"];
  isEditable: boolean;
}

interface RenderOptions
  extends ApplicationV2.RenderOptions,
    HandlebarsApplicationMixin.RenderOptions {}

export default class BiffCharacterSheet<
  RenderContext extends _RenderContext,
> extends HandlebarsApplicationMixin(ActorSheetV2)<RenderContext> {
  /** {@inheritdoc} */
  static override DEFAULT_OPTIONS = {
    classes: ["biff", "sheet", "actor", "character"],
    positions: {
      width: 600,
      height: 800,
    },
    form: {
      submitOnChange: true,
    },
  };

  /** {@inheritdoc} */
  static override PARTS = {
    header: { template: "systems/biff/templates/header.hbs" },
    main: {
      template: "systems/biff/templates/sheet.hbs",
      scrollable: [""],
    },
  };

  protected override async _prepareContext(
    options: DeepPartial<RenderOptions> & { isFirstRender: boolean },
  ): Promise<RenderContext> {
    return {
      ...(await super._prepareContext(options)),
      user: game.user,
      actor: this.actor,
      system: this.actor.system,
      BIFF,
      isEditable: this.isEditable,
    };
  }
}
