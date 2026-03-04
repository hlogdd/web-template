import { useEffect, useMemo } from "react";
import debounce from "lodash.debounce";

export const useDebouncedValidateField = (form: any, delay = 500) => {
  const debouncedValidate = useMemo(() => {
    return debounce((name: string) => {
      form.validateFields([name]);
    }, delay);
  }, [form, delay]);

  // Clear debounce khi unmount để tránh memory leak
  useEffect(() => {
    return () => {
      debouncedValidate.cancel();
    };
  }, [debouncedValidate]);

  return debouncedValidate;
};
