---
title: Components and themes
description: Current R-Ui Lib component families and appearance customization.
---

# Components and themes

R-Ui Lib builds screens from composable components. Add children to a root layout such as `Row`, `Column`, `Stack`, or `Grid`, then display the root in a `UiScreen`.

## Component families

| Family | Examples | Purpose |
| --- | --- | --- |
| Layout | `Row`, `Column`, `Stack`, `Grid`, `ScrollView`, `ClipStack` | Position, group, scroll, and clip content |
| Display | `Label`, `Badge`, `Panel`, `Card`, `Divider`, `ItemCard` | Present text, grouped content, and item previews |
| Controls | `Button`, `IconButton`, `Toggle`, `Chip`, `Tabs`, `Select`, `Radio`, `RadioGroup`, `SegmentedControl`, `Stepper`, `TextField`, `SearchField`, `Slider` | Let players make choices and enter values |
| Data and feedback | `ItemSlot`, `InventoryGrid`, `ProgressBar`, `CurveChart`, `Table`, `Modal`, toast notifications | Select items, show data, and communicate results |

The exact API is defined by the documented library release. Use that release's public classes and methods.

`RadioGroup<T>` presents mutually exclusive options vertically, including optional hints and disabled options. It supports an empty initial selection; mouse selection commits on release, while Up/Down moves and commits and Home/End selects the first or last enabled option. `Stepper<T>` edits a bounded number or cycles through a supplied option model with arrow buttons, mouse wheel, and keyboard. Tooltips can be position-aware: components such as `Stepper` can return a tooltip only over the part of their bounds where it applies.

Only one tooltip shows at a time. A tooltip set on a component wins; otherwise item components (`ItemCard`, `ItemSlot`, `InventoryGrid`, `ItemPreview`) show the vanilla tooltip of the item under the pointer, which custom components can offer by overriding `itemTooltipAt(mouseX, mouseY)` (since 0.12.0). The focused control's tooltip appears only while the player navigates with the keyboard, so clicking a button does not leave its tooltip behind.

See [one example for every component](./component-examples) for focused snippets you can adapt to your screen.

`Divider` reserves 5 pixels before and after its rule by default. For horizontal dividers this spacing is vertical; for vertical dividers it is horizontal. Use the four-argument constructor to set custom spacing, for example `new Divider(Divider.Orientation.HORIZONTAL, 1, null, new Insets(2, 0, 8, 0))` for 2 pixels above and 8 below the rule. Pass `Insets.ZERO` for no spacing.

## Themes

`UiTheme.DARK` and `UiTheme.LIGHT` provide built-in palettes. Set the global default during client initialization:

```java
UiThemes.setGlobalTheme(UiTheme.DARK);
```

A screen can use its own `UiTheme`. A custom theme combines a `UiPalette` of semantic ARGB colors with `UiTokens` for spacing, dimensions, typography, corner radii, and motion. Components use the active theme unless a component or screen supplies a local override.

## Sliders

Sliders support a single handle or an optional range with a lower and upper value. Values are clamped and snapped to the configured step; range handles cannot cross. The focused handle can be changed with Space, and keyboard controls adjust its value.

The change callback runs on every pixel of a drag. For work that should wait until the player settles, such as sending a packet, use `setOnCommit(value -> ...)` (since 0.15.0).

While its content is taller than the viewport, `ScrollView` keeps the scrollbar in a lane of its own in every theme. Do not reserve space for the bar in your rows.

## Item filters

`ItemSlot` holds a one-item reference and can be cleared. JEI integration is optional. `InventoryGrid.playerInventory()` displays the player's inventory and hotbar; custom containers can use `InventoryGrid` too. In custom interaction mode, the consumer handles writes and server synchronization.

## Workshop theme

Available since R-Ui Lib 0.11.0.

`UiTheme.WORKSHOP` provides warm gray pixel frames, inset fields, olive selection, native Minecraft text at scale 1.0, and immediate state changes. Dark and Light retain their default painters and transitions. Pass the theme to an individual screen to keep other mods' global appearance unchanged.

```java
import com.radaeli.ruilib.ui.*;
import net.minecraft.network.chat.Component;

public final class WorkshopExample {
    public static UiScreen screen() {
        Column content = new Column(4);
        content.add(new Panel(new Label(Component.literal("Workshop")))
                .setSurface(SurfaceVariant.TITLE_PLATE));
        content.add(new Label(Component.literal("A long title stays inside its row"))
                .setOverflow(UiText.Overflow.ELLIPSIS, 1));
        IconButton play = new IconButton(Component.literal("Play"), UiIcons.PLAY, () -> { });
        play.setSelected(true);
        content.add(play);
        Tabs tabs = new Tabs().setPlacement(Tabs.Placement.RIGHT);
        tabs.addTab(Component.literal("Queue"), UiIcons.PLAY,
                new Label(Component.literal("Upcoming tracks")));
        tabs.addTab(Component.literal("Settings"), UiIcons.SETTINGS,
                new Slider(0, 100, 50, value -> { }));
        content.add(tabs);
        return new UiScreen(Component.literal("Example"), new Panel(content), UiTheme.WORKSHOP);
    }
}
```
`Panel.setSurface` accepts DEFAULT, RAISED, INSET, PLAIN and TITLE_PLATE. Padding includes the border reserve. `Label.setOverflow` supports VISIBLE, CLIP, ELLIPSIS and WRAP with a maximum line count. Styled text is measured by the current Minecraft font.

`UiIcon` supports glyphs and texture regions; `UiIcons` supplies original pixel symbols. `IconButton.setIcon`, `setAccessibleName` and `setSelected` update a mounted control; selection alone does not execute its callback. Use snapshots owned by your mod as the source of truth. Textures must declare their full atlas dimensions and a valid region.

`Tabs.setPlacement` accepts TOP, LEFT and RIGHT; the complete tab strip is included in the component bounds. Side tabs use Up/Down; top tabs use Left/Right. Reserve the complete root through `jeiGuiBounds()` when composing a larger screen. `ScrollView.setSurface(PLAIN)` omits a nested frame.

Surface paint is delegated through `UiSkin`, with `UiSkinMetrics` and `UiVisualState`. The two-argument `UiTheme(palette, tokens)` constructor still uses the original painter. The record also exposes its skin: audit reflection/record serialization when integrating across versions. Disabled controls remain inactive while inspection can display their explanation.

Use the game's Font and ItemPreview; do not copy a font atlas or item texture into your mod to reproduce Workshop. Item colors, color swatches and mathematical chart values remain unchanged by the theme.

In the Style dialog, Panel padding reserves its frame and ProgressBar can hide its value label for thin tracks. Bounded Stepper arrows show independent availability; canStep(direction) reports it without executing the callback. Icon button names feed help text; this does not add full Minecraft narrator integration.

## Emphasis, status and accents

Available since R-Ui Lib 0.13.0.

This screen section combines a status badge, a card with an accent stripe, and buttons with different emphasis:

```java
package com.radaeli.example;

import com.radaeli.ruilib.ui.*;
import net.minecraft.network.chat.Component;

public final class EmphasisExample {
    public static UiScreen screen(Runnable save, Runnable remove) {
        UiTheme theme = UiTheme.DARK;
        Column details = new Column(4);
        details.add(new Badge(Component.literal("Online"), theme.palette().success()));

        Row actions = new Row(6);
        actions.add(new Button(Component.literal("Save"), save)
                .setVariant(ButtonVariant.PRIMARY));
        actions.add(new Button(Component.literal("Delete"), remove)
                .setVariant(ButtonVariant.DANGER));
        details.add(actions);

        Card card = new Card(Component.literal("Station"), details)
                .setAccentStripe(AccentEdge.LEFT, theme.palette().accent());
        return new UiScreen(Component.literal("Example"), card, theme);
    }
}
```

`Button.setVariant` accepts `DEFAULT`, `PRIMARY`, `SUCCESS`, `DANGER` and `GHOST`. `Button.setIcon(UiIcon)` draws an icon 4 pixels before the label and includes it in the measured size; pass `null` to remove it. A variant changes only the appearance, not the callback.

`Badge` is a non-clickable status pill. Its constructor takes the text and an ARGB color used for both the label and the translucent fill. `setText`, `setColor` and `setTextStyle` update it; the default text style is `SMALL`.

`Panel` and `Card` offer `setAccentStripe(edge, color)` and `setAccentStripe(edge, color, thickness)`. `AccentEdge` is `NONE`, `LEFT`, `TOP`, `RIGHT` or `BOTTOM`. The stripe is 2 pixels thick by default, follows the rounded corners, and a negative thickness throws `IllegalArgumentException`.

Tabs added with an icon now show it in the top strip as well. `UiIcons` adds `HOME`, `REFRESH` and `TRANSFER`.

### Palette and skin changes

`UiPalette` has a new `accentText` role: the foreground used on accent-colored surfaces. The previous 17-color and 13-color constructors still compile; the 17-color one uses `text` as `accentText`. In themes that are not pixelated, selected button labels use `accentText` and the active top tab label uses `accent`. Check this contrast in custom palettes.

`UiSkin` adds optional hooks: `button(context, bounds, state, variant)`, `buttonText(theme, enabled, selected, variant)`, `card(context, bounds, state)` and `tab(context, bounds, state, roundLeft, roundRight)`. Returning `false` from a painter hook keeps the library's renderer. By default, the variant-aware `button` hook passes only `DEFAULT` to your existing three-argument hook, so other variants use the library painter with your palette. This includes `UiTheme.WORKSHOP`.
