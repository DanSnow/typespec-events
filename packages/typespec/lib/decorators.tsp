import "../dist/decorators.js";

using TypeSpec.Reflection;

namespace TypespecEvents;

/**
 * Marks a TypeSpec model as a tracking event and provides an event name.
 *
 * @param target The model to mark as an event.
 * @param name The event name, in snake_case.
 */
extern dec event(target: Model, name: string);
