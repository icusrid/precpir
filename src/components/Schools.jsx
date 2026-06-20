import React, { useState } from 'react'
import UniIbadan from '../assets/uni-Ibadan.png'
import OAU from '../assets/OAU.png'
import Lautech from '../assets/Lautech.png'
import FUTA from '../assets/futa.png'
import Unilorin from '../assets/unilorin.png'
import FUOYE from '../assets/fuoye.png'
import Uniport from '../assets/uniport.png'
import UNN from '../assets/unn.png'
import LASU from '../assets/lasu.png'
import Uniben from '../assets/uniben.png'
import Unical from '../assets/unical 15.png'
import FUTO from '../assets/futo.png'

const schools = [
  { id: 1,  name: 'University of Ibadan',                       img: UniIbadan },
  { id: 2,  name: 'Obafemi Awolowo University Ile-Ife',          img: OAU       },
  { id: 3,  name: 'Ladoke Akintola University of Technology',    img: Lautech   },
  { id: 4,  name: 'Federal University of Technology Akure',      img: FUTA      },
  { id: 5,  name: 'University of Ilorin',                        img: Unilorin  },
  { id: 6,  name: 'Federal University Oye-Ekiti',                img: FUOYE     },
  { id: 7,  name: 'University of Port Harcourt',                 img: Uniport   },
  { id: 8,  name: 'University of Nigeria Nsukka',                img: UNN       },
  { id: 9,  name: 'Lagos State University',                      img: LASU      },
  { id: 10, name: 'University of Benin',                         img: Uniben    },
  { id: 11, name: 'University of Calabar',                       img: Unical    },
  { id: 12, name: 'Federal University of Technology Owerri',     img: FUTO      },
]

const INITIAL_COUNT = 8

function SchoolCard({ school }) {
  return (
    <button className="flex items-center gap-3 p-3 border border-gray-200 rounded-xl hover:border-blue-400 hover:shadow-sm transition-all text-left w-full group">
      <div className="w-11 h-11 rounded-full border border-gray-100 bg-white flex items-center justify-center flex-shrink-0 overflow-hidden">
        <img src={school.img} alt={school.name} className="w-full h-full object-contain p-0.5" />
      </div>
      <span className="text-sm text-gray-700 font-medium leading-tight group-hover:text-blue-700 transition-colors">
        {school.name}
      </span>
    </button>
  )
}

export default function Schools() {
  const [showAll, setShowAll] = useState(false)
  const visible = showAll ? schools : schools.slice(0, INITIAL_COUNT)

  return (
    <section className="py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-2xl md:text-3xl font-bold text-center text-gray-900 mb-10">
        Browse top schools category
      </h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {visible.map(school => (
          <SchoolCard key={school.id} school={school} />
        ))}
      </div>

      {!showAll && (
        <div className="text-center mt-6">
          <button
            onClick={() => setShowAll(true)}
            className="text-blue-600 text-sm font-semibold hover:underline"
          >
            show more...
          </button>
        </div>
      )}
    </section>
  )
}
