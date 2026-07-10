'use client'

import React from 'react'
import { Disclosure, DisclosureButton, DisclosurePanel } from '@headlessui/react'
import { Bars3Icon, BellIcon, XMarkIcon } from '@heroicons/react/24/outline'
import FormatColorTextIcon from '@mui/icons-material/FormatColorText';
import CategoryIcon from '@mui/icons-material/Category';
import { useRouter } from 'next/navigation';

const navigation = [
  { name: '首页', href: '/', current: true },
  // { name: '资讯', href: '/news', current: false },
  // { name: '项目', href: '/projects', current: false },
  { name: '关于', href: '/about', current: false },
]

function classNames(...classes: string[]) {
  return classes.filter(Boolean).join(' ')
}

export default function Header() {

  const router = useRouter()
  const handleClick = (text: string) => {
    if (window.location.pathname === '/') {
        const element = document.getElementById(text)
        element?.scrollIntoView({behavior: 'smooth'})
    } else {
        router.push(`/`)
        setTimeout(() => {
            const element = document.getElementById(text)
            element?.scrollIntoView({behavior: 'smooth'})
        }, 300)
    }
  }

  return (
    <Disclosure as="nav" className="bg-gray-800 w-full fixed">
      <div className="max-w-7xl">
        <div className="relative flex h-16 items-center">
          <div className="absolute inset-y-0 left-0 flex items-center sm:hidden">
            {/* Mobile menu button*/}
            <DisclosureButton className="group relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-white/5 hover:text-white focus:outline-2 focus:-outline-offset-1 focus:outline-indigo-500">
              <span className="absolute -inset-0.5" />
              <span className="sr-only">Open main menu</span>
              <Bars3Icon aria-hidden="true" className="block size-6 group-data-open:hidden" />
              <XMarkIcon aria-hidden="true" className="hidden size-6 group-data-open:block" />
            </DisclosureButton>
          </div>
          <div className="flex flex-1 items-center justify-center sm:items-stretch sm:justify-start">
            <div 
                  className='w-64 flex justify-center items-center gap-2'
                  onClick={() => handleClick('/')}
              >
                <CategoryIcon className='h-10 w-10 bg-white rounded-full p-0.5' />
                <p className='text-2xl font-bold text-white' onClick={() => handleClick('/')}>AI导航站</p>
            </div>
            <div className="flex">
              <div className="flex space-x-4">
                {navigation.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    aria-current={item.current ? 'page' : undefined}
                    className={classNames(
                      item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                      'rounded-md px-3 py-2 text-md font-medium',
                    )}
                  >
                    {item.name}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* <div className="absolute inset-y-0 right-0 flex items-center pr-2 sm:static sm:inset-auto sm:ml-6 sm:pr-0">
            <button
              type="button"
              className="relative rounded-full p-1 text-gray-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-500"
            >
              <span className="absolute -inset-1.5" />
              <span className="sr-only">View notifications</span>
              <BellIcon aria-hidden="true" className="size-6" />
            </button>
          </div> */}

        </div>
      </div>

      <DisclosurePanel className="sm:hidden">
        <div className="space-y-1 px-2 pt-2 pb-3">
          {navigation.map((item) => (
            <DisclosureButton
              key={item.name}
              as="a"
              href={item.href}
              aria-current={item.current ? 'page' : undefined}
              className={classNames(
                item.current ? 'bg-gray-900 text-white' : 'text-gray-300 hover:bg-white/5 hover:text-white',
                'block rounded-md px-3 py-2 text-base font-medium',
              )}
            >
              {item.name}
            </DisclosureButton>
          ))}
        </div>
      </DisclosurePanel>
    </Disclosure>
  )
}
