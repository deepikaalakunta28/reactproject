const jobLoader = async ({ params }) => {
  const res = await fetch(`/api/jobs/${params.id}`);

  if (!res.ok) {
    throw new Error(`Failed to load job with id ${params.id}`);
  }

  const data = await res.json();
  return data;
};

export { jobLoader };
