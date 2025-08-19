import { cn } from "@/lib/utils"

interface ImageSource {
  src: string
  alt: string
}

interface ShowImageListItemProps {
  text: string
  images: [ImageSource, ImageSource]
}

function RevealImageListItem({ text, images }: ShowImageListItemProps) {
  const container = "absolute right-8 -top-1 z-40 h-24 w-20"
  const effect =
    "relative duration-500 delay-100 shadow-none group-hover:shadow-2xl scale-0 group-hover:scale-100 opacity-0 group-hover:opacity-100 group-hover:w-64 group-hover:h-48 w-20 h-24 overflow-hidden transition-all rounded-lg"

  return (
    <div className="group relative h-fit w-fit overflow-visible py-8">
      <h1 className="text-7xl font-black text-black transition-all duration-500 group-hover:opacity-40">{text}</h1>
      <div className={container}>
        <div className={effect}>
          <img alt={images[1].alt} src={images[1].src || "/placeholder.svg"} className="h-full w-full object-cover" />
        </div>
      </div>
      <div
        className={cn(
          container,
          "translate-x-0 translate-y-0 rotate-0 transition-all delay-150 duration-500 group-hover:translate-x-8 group-hover:translate-y-8 group-hover:rotate-12",
        )}
      >
        <div className={cn(effect, "duration-200")}>
          <img alt={images[0].alt} src={images[0].src || "/placeholder.svg"} className="h-full w-full object-cover" />
        </div>
      </div>
    </div>
  )
}

function RevealImageList() {
  const items: ShowImageListItemProps[] = [
    {
      text: "Frontend",
      images: [
        {
          src: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "React Development",
        },
        {
          src: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Frontend Code",
        },
      ],
    },
    {
      text: "Backend",
      images: [
        {
          src: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Server Development",
        },
        {
          src: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Database Design",
        },
      ],
    },
    {
      text: "Mobile",
      images: [
        {
          src: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Mobile App Development",
        },
        {
          src: "https://images.unsplash.com/photo-1551650975-87deedd944c3?w=400&auto=format&fit=crop&q=60&ixlib=rb-4.0.3",
          alt: "Mobile UI Design",
        },
      ],
    },
  ]
  return (
    <div className="flex flex-col gap-1 rounded-sm bg-white px-8 py-4">
      <h3 className="text-sm font-black uppercase text-gray-500">My Expertise</h3>
      {items.map((item, index) => (
        <RevealImageListItem key={index} text={item.text} images={item.images} />
      ))}
    </div>
  )
}

export { RevealImageList }
