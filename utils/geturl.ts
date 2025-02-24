const url = `${process.env.NEXT_PUBLIC_API_BASE_URL}`;
const socketUrl = `${process.env.SOCKET_ORIGIN}`;

export const getUrl = () => {
  return url;
};

export const getSocketUrl = () => {
  return socketUrl;
};
