import Image from "next/image";
import CardMenu from "@/components/common/CardMenu";
import CountryMap from "@/components/ecommerce/CountryMap";

// Sample data. Replace it with data from your API or database.
const countries = [
  { name: "USA", flag: "/images/country/country-01.svg", customers: 2379 },
  { name: "France", flag: "/images/country/country-02.svg", customers: 589 },
];
const totalCustomers = countries.reduce((sum, c) => sum + c.customers, 0);

const markers: { name: string; coords: [number, number] }[] = [
  { name: "United States", coords: [37.2580397, -104.657039] },
  { name: "India", coords: [20.7504374, 73.7276105] },
  { name: "Ireland", coords: [53.613, -11.6368] },
  { name: "Australia", coords: [-25.0304388, 115.2092761] },
];

export default function DemographicCard() {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="flex justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-800 dark:text-white/90">
            Customers Demographic
          </h3>
          <p className="mt-1 text-theme-sm text-gray-500 dark:text-gray-400">
            Number of customers based on country
          </p>
        </div>

        <CardMenu items={[{ label: "View More" }, { label: "Delete" }]} />
      </div>
      <div className="my-6 h-[212px] overflow-hidden rounded-2xl border border-gray-200 bg-gray-50 dark:border-gray-800 dark:bg-gray-900">
        <CountryMap markers={markers} />
      </div>

      <ul className="space-y-5">
        {countries.map(({ name, flag, customers }) => {
          const share = `${Math.round((customers / totalCustomers) * 100)}%`;
          return (
            <li key={name} className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Image
                  width={48}
                  height={48}
                  src={flag}
                  alt=""
                  className="w-8"
                />
                <div>
                  <p className="text-theme-sm font-semibold text-gray-800 dark:text-white/90">
                    {name}
                  </p>
                  <span className="block text-theme-xs text-gray-500 dark:text-gray-400">
                    {customers.toLocaleString("en-US")} Customers
                  </span>
                </div>
              </div>

              <div className="flex w-full max-w-[140px] items-center gap-3">
                <div className="h-2 w-full max-w-[100px] rounded-sm bg-gray-200 dark:bg-gray-800">
                  <div
                    className="h-full rounded-sm bg-brand-500"
                    style={{ width: share }}
                  />
                </div>
                <p className="text-theme-sm font-medium text-gray-800 dark:text-white/90">
                  {share}
                </p>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
