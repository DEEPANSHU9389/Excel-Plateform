export const getErrorMessage = (error) => {
  if (error.response) {
    const { status, data } = error.response;
    return data?.message || `Server responded with ${status}`;
  }
  if (error.request) {
    return 'No response from server';
  }
  return error.message || 'Unknown error occurred';
};
