import { cache } from "react";

import { getGetSession } from "../gen/auth/requests/getGetSession";
import type { GetSessionQueryResponse } from "../gen/auth/types/GetGetSession";

export const getCurrentUser = cache(async () => {
  const [error, data] = await getGetSession();

  if (error || !data) {
    return null;
  }

  return data as GetSessionQueryResponse;
});
