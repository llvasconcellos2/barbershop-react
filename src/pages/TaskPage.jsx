import { ChevronLeftIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useSearchParams } from "react-router-dom";

export default function TaskPage() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const title = searchParams.get("title");
  const description = searchParams.get("description");

  return (
    <div className="w-[500px] space-y-4">
      <div className="flex justify-center">
        <button onClick={() => navigate(-1)}>
          <ChevronLeftIcon className="text-slate-100" />
        </button>
        <h1 className="text-3xl text-slate-100 font-bold text-center w-full">
          Task Details
        </h1>
      </div>
      <div className="bg-slate-200 p-4 rounded-md text-slate-600">
        <h2 className="text-xl font-bold">{title}</h2>
        <p>{description}</p>
      </div>
    </div>
  );
}
