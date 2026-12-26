import { ArrowUpRight } from "phosphor-react";
import { Link } from "react-router-dom";

const ExploreMoreCard = ({ data }) => (
  <Link
    to={`/explore/${data.slug}`}
    className="block text-[#0f592e] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-green-900"
  >
    <div className="overflow-hidden">
      <img
        src={data.image}
        alt=""
        className="image-fade h-[10rem] lg:h-[12rem] xl:h-[13rem] w-full object-cover"
      />
    </div>
    <div className="mt-2 flex items-center justify-between gap-2 sm:text-[1.1rem] lg:text-[1.1rem] xl:font-semibold">
      {data.name}
      <ArrowUpRight aria-hidden="true" className="size-4 shrink-0" />
    </div>
  </Link>
);

export default ExploreMoreCard;
