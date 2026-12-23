declare const form: any;
declare const useWatch: any;
export const code = useWatch({ control: form.control, name: "code" });
export const now = form.getValues("code");
export const sub = form.watch((values: unknown) => values);
export const sub2 = form.watch(function onChange() {});
