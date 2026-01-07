// utils/queryBuilder.ts
export const buildQueryParams = (payload: Record<string, any>): string => {
    const params = new URLSearchParams();
  
    Object.entries(payload).forEach(([key, value]) => {
      if (value === null || value === undefined || value === "") return;
  
      // Handle arrays properly: ?ids=1&ids=2
      if (Array.isArray(value)) {
        value.forEach((v) => params.append(key, String(v)));
      } else {
        params.append(key, String(value));
      }
    });
  
    return params.toString();
  };
  