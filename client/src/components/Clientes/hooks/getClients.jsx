/* eslint-disable react-hooks/rules-of-hooks */
import { useQuery } from "@tanstack/react-query";
import { db } from "../../../firebase";
import { collection, getDocs } from "firebase/firestore";

export function useGetClients() {
  return useQuery({
    queryKey: ["clientes"],
    queryFn: async () => {
      try {
        const snapshot = await getDocs(collection(db, "Clientes"));
        // Mapear documentos correctamente
        return snapshot.docs.map((doc) => ({
          ...doc.data(),
          id: doc.id,
        }));
      } catch (error) {
        console.error("Error obteniendo clientes:", error);
        throw new Error("No se pudieron cargar los clientes"); // React Query captura esto como error
      }
    },
    staleTime: 1000 * 60 * 10, // 10 minutos
  });
}
