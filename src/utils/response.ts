export const success = (message: string, data: any = null) => ({
  status: true,
  message,
  data,
});

export const error = (message: string, err: any = null) => ({
  status: false,
  message,
  error: err?.message || err,
});
