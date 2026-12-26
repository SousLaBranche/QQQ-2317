import { useQuery } from "@tanstack/react-query";
import { orpc } from "../lib/api";
export const useOrderStatus = (id: string) =>
  useQuery(orpc.shop.status.queryOptions({ input: { id }, enabled: !!id, retry: false }));
