// import React from 'react'
// import {Link} from "react-router-dom"
// const Navbar = ({currentUser}) => {
//   return (
//     <>
//      <nav className="fixed w-full bg-gray-100 border-b border-default">
//   <div className="px-3 py-3 lg:px-5 lg:pl-3">
//     <div className="flex items-center justify-between">
//       <div className="flex items-center justify-start rtl:justify-end">
//         <button data-drawer-target="top-bar-sidebar" data-drawer-toggle="top-bar-sidebar" aria-controls="top-bar-sidebar" type="button" className="sm:hidden text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base text-sm p-2 focus:outline-none">
//             <span className="sr-only">Open sidebar</span>
//             <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
//   <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h10"/>
//    </svg>
//          </button>
//       </div>
//       <div className="flex items-center">
//          <div className="">
//                  <input type="text" name="" id="" placeholder='Search' className='w-80 rounded' />
//          </div>
      
//           <div className="flex items-center ms-3">
//             <div>
//               <button type="button" className="flex text-sm bg-gray-800 rounded-full focus:ring-4 focus:ring-gray-300 dark:focus:ring-gray-600" aria-expanded="false" data-dropdown-toggle="dropdown-user">
//                 <span className="sr-only">Open user menu</span>
//                 <img className="w-8 h-8 rounded-full" src="https://flowbite.com/docs/images/people/profile-picture-5.jpg" alt="user photo"/>
//               </button>
//             </div>
//             <div className="z-50 hidden bg-neutral-primary-medium border border-default-medium rounded-base shadow-lg w-44" id="dropdown-user">
//               <div className="px-4 py-3 border-b border-default-medium" role="none">
//                 {currentUser ? (<>
//                 <p className="text-sm font-medium text-heading" role="none">
//                 {currentUser.name}
//                 </p>
//                 <p className="text-sm text-body truncate" role="none">
//                  {currentUser.email}
//                 </p>
//                 <p className="text-sm text-body truncate" role="none">
//                  {currentUser.role}
//                 </p>
//                 </>):null}
                
//               </div>
//               <ul className="p-2 text-sm text-body font-medium" role="none">
//                 <li>
//                   <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded" role="menuitem">Dashboard</a>
//                 </li>
//                 <li>
//                   <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded" role="menuitem">Settings</a>
//                 </li>
//                 <li>
//                   <a href="#" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded" role="menuitem">Earnings</a>
//                 </li>
//                 <li>
//                   <a href="/" className="inline-flex items-center w-full p-2 hover:bg-neutral-tertiary-medium hover:text-heading rounded" role="menuitem">Sign out</a>
//                 </li>
//               </ul>
//             </div>
//           </div>
//         </div>
//     </div>
//   </div>
// </nav>
              
// <button data-drawer-target="default-sidebar" data-drawer-toggle="default-sidebar" aria-controls="default-sidebar" type="button" className="text-heading bg-transparent box-border border border-transparent hover:bg-neutral-secondary-medium focus:ring-4 focus:ring-neutral-tertiary font-medium leading-5 rounded-base ms-3 mt-3 text-sm p-2 focus:outline-none inline-flex sm:hidden">
//    <span className="sr-only">Open sidebar</span>
//    <svg className="w-6 h-6" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24">
//   <path stroke="currentColor" stroke-linecap="round" stroke-width="2" d="M5 7h14M5 12h14M5 17h10"/>
//    </svg>
// </button>

// <aside id="default-sidebar" className="fixed top-0 left-0   z-40 w-64 h-full transition-transform -translate-x-full sm:translate-x-0" aria-label="Sidebar">
//    <div className="h-full px-3  py-4 overflow-y-auto bg-purple-500 text-white border-e border-default">
//         <div className="p-1 m-2">
//             <h1>{currentUser.role}</h1>
//         </div>
//       <ul className="space-y-2 font-medium pt-5">
//          <li>
//             <Link to="#"  className="flex items-center px-2 py-1.5  rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
//                <svg className="w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 6.025A7.5 7.5 0 1 0 17.975 14H10V6.025Z"/><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.5 3c-.169 0-.334.014-.5.025V11h7.975c.011-.166.025-.331.025-.5A7.5 7.5 0 0 0 13.5 3Z"/></svg>
//                <span className="ms-3">Dashboard</span>
//             </Link>
//          </li>
//          <li>
//             <Link to="/createRequest" className="flex items-center px-2 py-1.5 rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
//                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 5v14M9 5v14M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1Z"/></svg>
//                <span className="flex-1 ms-3 whitespace-nowrap">New request</span>
              
//             </Link>
//          </li>
//          <li>
//             <Link to="#" className="flex items-center px-2 py-1.5  rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
//                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 13h3.439a.991.991 0 0 1 .908.6 3.978 3.978 0 0 0 7.306 0 .99.99 0 0 1 .908-.6H20M4 13v6a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-6M4 13l2-9h12l2 9M9 7h6m-7 3h8"/></svg>
//                <span className="flex-1 ms-3 whitespace-nowrap">My request</span>
               
//             </Link>
//          </li>
        
//          <li>
//             <Link to="/" className="flex items-center px-2 py-1.5  rounded-base hover:bg-neutral-tertiary hover:text-fg-brand group">
//                <svg className="shrink-0 w-5 h-5 transition duration-75 group-hover:text-fg-brand" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 12H4m12 0-4 4m4-4-4-4m3-4h2a3 3 0 0 1 3 3v10a3 3 0 0 1-3 3h-2"/></svg>
//                <span className="flex-1 ms-3 whitespace-nowrap">Logout</span>
//             </Link>
//          </li>
//       </ul>
//    </div>
// </aside>

// <div className="p-4 sm:ml-64">
//    <div className="p-4 b-1 m-15 border-default border-dashed rounded-base">
//       <div className="grid grid-cols-3 gap-3">
//          <div className="items-center p-7 h-30 mb-5 rounded-base bg-cyan-500 text-white text-2xl">
//              <h1>Welcome, {currentUser.name.toUpperCase()}</h1>
//             <p>Have a great day</p>
//          </div>
//       </div>  
//       </div>
//    </div>
//     </>
//   )
// }

// export default Navbar