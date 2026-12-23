declare const form: any;
export const code = form.watch("code");
export const list = form.watch(["a", "b"]);
export const all = form.watch();
export const busy = form.formState.isSubmitting;
