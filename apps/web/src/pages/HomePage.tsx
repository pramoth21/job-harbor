import { useQuery } from '@tanstack/react-query';

function HomePage() {
  const { data, isSuccess } = useQuery({
    queryKey: ['frontend-test'],
    queryFn: async () => 'TanStack Query is working!',
  });

  return (
    <div>
      <h1 className="text-3xl font-bold text-blue-700">Job Harbor Home</h1>
      <p>AI-Assisted Recruitment Platform</p>
      {isSuccess && <p>{data}</p>}
    </div>
  );
}

export default HomePage;
