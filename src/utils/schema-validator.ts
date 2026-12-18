export const getErrorMessageByPropertyName = (
  obj: Record<string, any>,
  propertyPath: string
) => {
  // let obj = errors;
  // let propertyPath = "user.name.firstName";
  // let propertyPath = "user.name.lastName";

  const properties = propertyPath.split(".");
  // ["user", "name", "firstName"][("user", "name", "lastName")];
  let value = obj;

  for (let prop of properties) {
    if (value[prop]) {
      value = value[prop];
    } else {
      return undefined;
    }
  }

  return value.message;
};
