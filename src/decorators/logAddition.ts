export function LogAddition(
  target: any,
  propertyKey: string,
  descriptor: PropertyDescriptor
) {
  const originalMethod = descriptor.value;
  descriptor.value = function (...args: any[]) {
    console.log("Új feladat hozzáadás kezdődött...");
    const result = originalMethod.apply(this, args);
    console.log("Feladat hozzáadva:", result);
    return result;
  };
}
