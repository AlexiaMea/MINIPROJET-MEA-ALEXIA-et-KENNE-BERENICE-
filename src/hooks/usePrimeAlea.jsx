import { useQuery } from '@tanstack/react-query';

const fetchNumberAlea = async () => {
  const response = await fetch('https://api.3ti.site/random-prime?max=50');
  if (!response.ok) throw new Error('Erreur');
  const data = await response.json();
  return data; 
};

export const usePrimeAlea = () => {
  const query = useQuery({
    queryKey: ['numberAlea'],
    queryFn: fetchNumberAlea,
    enabled: false,
    retry: false,
    refetchOnWindowFocus: false,
  });

  return {
    ...query,
    refetch: () => {
      console.log('refetch déclenché !'); 
      query.refetch();
    },
  };
};