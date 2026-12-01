const paths = {
  stream: 'M3 7h10M17 7h4M3 12h4M11 12h10M3 17h12M19 17h2',
  chart: 'M4 19V5M4 19h16M8 15l4-5 3 3 5-7',
  wrench: 'M14.5 6.5a4 4 0 0 1 5-3.5l-2.5 2.5 1.5 1.500L21 4.500a4 4 0 0 1-5.5 5L7 18a2 2 0 0 1-3-3l8.5-8.500Z',
  terminal: 'M4 5h16v14H4zM7.5 9.500l3 2.5-3 2.500M13 15h4',
  download: 'M12 4v11M7.5 11 12 15.5 16.5 11M5 20h14',
  arrow: 'M4 12h15M13 6l6 6-6 6',
  external: 'M7 17 17 7M9 7h8v8',
  menu: 'M4 7h16M4 12h16M4 17h16',
  close: 'M6 6l12 12M18 6 6 18',
  camera: 'M4 4h16v16H4zM12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8ZM17 7h.01',
  live: 'M5 4h15v10l-4 4h-4l-3 3v-3H5zM11 8v5M16 8v5',
}

const Icon = ({ name, size = 20 }) => (
  <svg
    className='icon'
    width={size}
    height={size}
    viewBox='0 0 24 24'
    fill='none'
    stroke='currentColor'
    strokeWidth='1.8'
    strokeLinecap='round'
    strokeLinejoin='round'
    aria-hidden='true'
  >
    <path d={paths[name]} />
  </svg>
)

export default Icon
