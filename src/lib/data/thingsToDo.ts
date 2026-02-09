export const thingsToDo: ThingToDo[] = [];

export const getThingToDoBySlug = (slug: string): ThingToDo | undefined => {
  return thingsToDo.find(thing => thing.slug === slug);
};
