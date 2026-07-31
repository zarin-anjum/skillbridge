import { Link } from 'react-router-dom'
import { ArrowRight, MapPin, Clock } from 'lucide-react'

const DOMAIN_COLORS = {
  'Web Dev': 'bg-blue-50 text-blue-600 border-blue-100 dark:bg-blue-950/30 dark:text-blue-400 dark:border-blue-900/30',
  'Data': 'bg-emerald-50 text-emerald-600 border-emerald-100 dark:bg-emerald-950/30 dark:text-emerald-400 dark:border-emerald-900/30',
  'Backend': 'bg-orange-50 text-orange-600 border-orange-100 dark:bg-orange-950/30 dark:text-orange-400 dark:border-orange-900/30',
  'Design': 'bg-pink-50 text-pink-600 border-pink-100 dark:bg-pink-950/30 dark:text-pink-400 dark:border-pink-900/30',
}

const FEATURED_LISTINGS = [
  {
    id: '1',
    title: 'Frontend Developer Intern',
    company: 'TechNova Ltd.',
    domain: 'Web Dev',
    location: 'Dhaka, BD',
    skills: ['React', 'Tailwind', 'JavaScript'],
    deadline: 'Jul 15, 2025',
  },
  {
    id: '2',
    title: 'Data Analyst Intern',
    company: 'Insight Analytics',
    domain: 'Data',
    location: 'Remote',
    skills: ['Python', 'SQL', 'Excel'],
    deadline: 'Jul 20, 2025',
  },
  {
    id: '3',
    title: 'Backend Engineer Intern',
    company: 'CloudStack Inc.',
    domain: 'Backend',
    location: 'Chittagong, BD',
    skills: ['Node.js', 'MongoDB', 'REST API'],
    deadline: 'Aug 1, 2025',
  },
]

const FeaturedListings = () => {
  return (
    <section className="bg-purple-50 px-4 py-16 dark:bg-gray-950">
      <div className="mx-auto max-w-5xl">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-purple-500 dark:text-purple-400">
              Opportunities
            </p>
            <h2 className="mt-1 text-2xl font-bold text-gray-900 dark:text-white">
              Featured listings
            </h2>
          </div>
          <Link
            to="/listings"
            className="hidden items-center gap-1 text-sm font-semibold text-purple-600 hover:underline dark:text-purple-400 sm:flex"
          >
            View all <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURED_LISTINGS.map(listing => (
            <Link
              key={listing.id}
              to={`/listings/${listing.id}`}
              className="group flex flex-col rounded-xl border border-gray-200 bg-gray-50 p-5 transition-all hover:-translate-y-0.5 hover:border-purple-200 hover:shadow-lg hover:shadow-purple-100/50 dark:border-gray-800 dark:bg-gray-900 dark:hover:border-purple-800 dark:hover:shadow-purple-900/20"
            >
              {/* Top row */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-100 text-lg font-bold text-purple-600 dark:bg-purple-900/40 dark:text-purple-400">
                  {listing.company[0]}
                </div>
                <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${DOMAIN_COLORS[listing.domain] || 'bg-gray-100 text-gray-600'}`}>
                  {listing.domain}
                </span>
              </div>

              {/* Title + company */}
              <div className="mt-3">
                <p className="font-semibold text-gray-900 transition-colors group-hover:text-purple-600 dark:text-white dark:group-hover:text-purple-400">
                  {listing.title}
                </p>
                <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{listing.company}</p>
              </div>

              {/* Skills */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {listing.skills.map(skill => (
                  <span
                    key={skill}
                    className="rounded-md bg-white px-2 py-0.5 text-xs font-medium text-gray-600 ring-1 ring-gray-200 dark:bg-gray-800 dark:text-gray-400 dark:ring-gray-700"
                  >
                    {skill}
                  </span>
                ))}
              </div>

              {/* Footer */}
              <div className="mt-4 flex items-center justify-between border-t border-gray-200 pt-3 dark:border-gray-700">
                <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                  <MapPin className="h-3 w-3" /> {listing.location}
                </span>
                <span className="flex items-center gap-1 text-xs text-gray-400 dark:text-gray-500">
                  <Clock className="h-3 w-3" /> {listing.deadline}
                </span>
              </div>
            </Link>
          ))}
        </div>

        {/* Mobile view all */}
        <div className="mt-6 text-center sm:hidden">
          <Link
            to="/listings"
            className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 hover:underline dark:text-purple-400"
          >
            View all listings <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  )
}

export default FeaturedListings