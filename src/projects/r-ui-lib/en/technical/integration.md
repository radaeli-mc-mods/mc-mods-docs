---
title: Integration guide
description: Add R-Ui Lib to a Forge or NeoForge mod and use its UI API.
---

# Integrate R-Ui Lib

R-Ui Lib is a separate runtime dependency. A consumer compiles against the library JAR and declares the dependency so the game loads both mods; it does not embed the library JAR in its own artifact.

## Add the dependency

Place the runtime JAR in the consumer project, then add it to the Gradle classpath:

```groovy
dependencies {
    implementation files("libs/r_ui_lib-1.21.1-neoforge-<version>.jar")
}
```

The JAR contains loader metadata, so the mod development run can discover it. Players install the library as a separate mod.

Declare the dependency in the consuming mod's metadata. For NeoForge, a client-only dependency can be declared as:

```toml
[[dependencies.${mod_id}]]
modId="r_ui_lib"
type="required"
versionRange="[0.13.0,)"
ordering="AFTER"
side="CLIENT"
```

Match the version range and metadata format to the library release and loader target actually used by your mod.

## Use the public API

Public UI classes are in `com.radaeli.ruilib.ui`. Screen and component types that reference Minecraft client classes must be accessed from client-side code only.

Choose a global theme during client initialization:

```java
UiThemes.setGlobalTheme(UiTheme.DARK); // or UiTheme.LIGHT
```

Create controls as regular Java objects and add them to a root component. A `UiScreen` supplies the screen lifecycle, drawing, and input dispatch for the component tree.

## Item selection

`ItemSlot` stores a filter reference, not an inventory stack. `InventoryGrid` can let a player select items from an inventory without changing it. With JEI installed, supported item slots inside a `UiScreen` also accept JEI drag operations.

For containers that the consumer owns, use the grid's custom interaction mode and apply and synchronize inventory changes in the consumer. The library does not write to a container for that mode.

## Create Redstone Link frequency

Available since R-Ui Lib 0.14.0.

`RedstoneLinkFrequencySlots` (package `com.radaeli.ruilib.compat.create`) is a pair of ghost item slots for a Create Redstone Link frequency. It is available only when Create is installed. R-Ui Lib never compiles against Create and the class references no Create types, so the library and your mod load normally without Create. Constructing the component without Create throws an `IllegalStateException`, so check `CreateCompat.isLoaded()` first:

```java
import com.radaeli.ruilib.compat.create.CreateCompat;
import com.radaeli.ruilib.compat.create.RedstoneLinkFrequencySlots;

if (CreateCompat.isLoaded()) {
    RedstoneLinkFrequencySlots frequency = new RedstoneLinkFrequencySlots(firstItem, secondItem)
            .setOrientation(RedstoneLinkFrequencySlots.Orientation.HORIZONTAL) // default
            .setGap(2) // default, 0 to 64 px
            .setOnFrequencyChanged((first, second) -> sendFrequencyToServer(first, second));
    content.add(frequency);
}
```

`sendFrequencyToServer` stands for your own code: the component does not talk to Create, so apply the two stacks to your block or packet yourself.

- The pair always renders two square slots, 18 px by default (`setSlotSize` accepts 16 to 64). `VERTICAL` places the second slot under the first.
- The first slot is red and the second blue, matching Create's frequency colors. Override them with `setFirstBackgroundColor` and `setSecondBackgroundColor`.
- Slots store references only: each stack is copied with a count of one and nothing leaves an inventory.
- Inside a `UiScreen` the player can drag an item from an `InventoryGrid` picker onto a slot, click an item and then a slot, or drag from JEI. Shift-clicking a picker item fills the first slot, then the second; it only targets the pair when the pair holds the only enabled `ItemSlot`s on screen or `quickFillTarget()` names it.
- While a picker item is carried, both slots show a green drop highlight, stronger under the pointer. JEI draws its own green target highlight.
- Right-click, Delete, or Backspace clears a slot. Use `firstItem()`, `secondItem()`, `setFrequency(first, second)`, and `clear()` from code.

Implement `QuickFillTarget` on your own component to receive shift-clicks for another group of `ItemSlot`s.

## Screens with real slots

Available since R-Ui Lib 0.15.0.

`UiContainerScreen<M>` puts a component tree around a vanilla menu. The slots belong to the menu: clicking takes the item out, shift-click, the drop key and the hotbar keys work, and JEI sees them. Use it whenever the player should move items; `ItemSlot` and `InventoryGrid` only handle references. In this partial example, `content()` stands for your own component tree.

```java
public final class CrateScreen extends UiContainerScreen<CrateMenu> {
    public CrateScreen(CrateMenu menu, Inventory inventory, Component title) {
        super(menu, inventory, title, content(), UiTheme.DARK, 176, 166);
    }
}
```

- The menu sets each slot position relative to the panel, and the screen paints a themed frame under every active slot. Leave that room free in the tree; `slotBounds(slot)` returns where a slot is on screen.
- Vanilla titles are not drawn. Add a `Label` instead.
- For plates beside the panel, override `layoutRoot` and return their areas from `sideBounds()`. JEI stays clear of them, and a click there does not throw the held item.
- `UiScreen` and `UiContainerScreen` both implement `UiView`, for code that serves either.

## Dragging between components

Available since R-Ui Lib 0.15.0.

A component that implements `DragSource` can be dragged by any part of it onto a `DropTarget` of the same screen. A press that does not move stays a click, and a `null` payload means there is nothing to drag. In this partial example, `binding`, `id`, `icon`, `highlighted` and `swap` are your own.

```java
final class BindingRow extends UiComponent implements DragSource, DropTarget {
    @Override
    public Object dragPayload(double mouseX, double mouseY) {
        return binding.isEmpty() ? null : id;
    }

    @Override
    public void renderDragged(UiContext context, double mouseX, double mouseY) {
        ItemRenderer.render(context, icon, (int) mouseX - 8, (int) mouseY - 8);
    }

    @Override
    public void dragMoved(Object payload, boolean over, double mouseX, double mouseY) {
        highlighted = over && payload != null && !payload.equals(id);
    }

    @Override
    public boolean drop(Object payload, double mouseX, double mouseY) {
        return payload instanceof String other && swap(other, id);
    }
}
```

Escape cancels the drag. A `ScrollView` scrolls while the pointer rests near its top or bottom edge, and `Tabs` opens the tab the pointer rests on.

A screen with several Redstone Link frequency pairs overrides `quickFillTarget()` to name the pair that a shift-click fills.

## Checking a layout

Available since R-Ui Lib 0.15.0.

`UiLayoutAudit.audit(view, font, width, height)` returns the layout mistakes of an open screen: covered controls, content outside the window or its container, and text cut without a tooltip. It scrolls through every `ScrollView` and includes the slots of a `UiContainerScreen`. Run it from an automated client run for each screen, window size and language. A custom component that cuts text overrides `contentFits`.

## Publishing and artifacts

For a local integration, build the runtime artifacts with the project Gradle wrapper and use a matching JAR. The library also provides a Maven publishing workflow; it requires a repository endpoint configured by the maintainer. Never include publishing credentials in source files.

See [loaders and validation](./loaders-and-validation) for build targets and repeatable checks.
