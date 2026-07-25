export let globalWrapper: any = null;

export const setGlobalWrapper = (wrapper: any) => {
  console.log("WrapperRef set in Canvas:", wrapper);
  globalWrapper = wrapper;
};

export const getGlobalWrapper = () => globalWrapper;