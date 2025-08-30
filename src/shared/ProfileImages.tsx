import { FaPlus } from "react-icons/fa";

const ProfileImages = () => {
  const projectsData = [
    {
      id: 1,
      image: "/Cards.png",
      title: "Modern",
      description:
        "As Uber works through a huge amount of internal management turmoil.",
      avatars: [
        "/profileLogo.jpg",
        "ProfileLogo2.png",
        "/profileLogo.jpg",
        "ProfileLogo2.png",
      ],
    },
    {
      id: 2,
      image: "Cards.png",
      title: "Scandinavian",
      description:
        "Music is something that every person has his or her own specific opinion about.",
      avatars: ["/profileLogo.jpg", "ProfileLogo2.png", "/profileLogo.jpg"],
    },
    {
      id: 3,
      image: "Cards.png",
      title: "Minimalist",
      description:
        "Different people have different taste, and various types of music of internal management turmoil.",
      avatars: ["/profileLogo.jpg", "ProfileLogo2.png"],
    },
  ];

  return (
    <div className="p-[2vw] bg-gray-50 font-sans">
      {/* Header */}
      <div className="mb-[3vh]">
        <h1 className="text-[2vw] font-bold text-gray-800">Projects</h1>
        <p className="text-[1vw] text-gray-600">Architects design houses</p>
      </div>

      {/* Project Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-[2vw]">
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="bg-white rounded-[1vw] shadow-md overflow-hidden"
          >
            {/* Project Image */}
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-[20vh] object-cover"
            />

            {/* Project Content */}
            <div className="p-[1.5vw]">
              <h3 className="text-[0.9vw] text-gray-500 font-semibold mb-[0.5vh]">
                Project #{project.id}
              </h3>
              <h2 className="text-[1.2vw] font-bold text-gray-800 mb-[1vh]">
                {project.title}
              </h2>
              <p className="text-[0.9vw] text-gray-600 mb-[2vh]">
                {project.description}
              </p>

              {/* Footer - Button + Avatars */}
              <div className="flex items-center justify-between">
                <button className="px-[1.5vw] py-[0.8vh] text-[0.9vw] font-semibold text-blue-600 border border-blue-600 rounded-[0.6vw] hover:bg-blue-50 transition-colors">
                  VIEW ALL
                </button>
                <div className="flex -space-x-[0.8vw]">
                  {project.avatars.map((avatar, idx) => (
                    <img
                      key={idx}
                      src={avatar}
                      alt={`Avatar ${idx}`}
                      className="w-[2vw] h-[2vw] rounded-full border-[0.3vw] border-white"
                      style={{ zIndex: project.avatars.length - idx }}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Create New Project Card */}
        <div className="bg-white rounded-[1vw] shadow-md flex flex-col items-center justify-center p-[2vw] text-gray-500 border-[0.3vw] border-dashed border-gray-300">
          <FaPlus className="text-[1.5vw]" />
          <p className="text-[0.9vw] font-semibold mt-[0.5vh]">
            Create a New Project
          </p>
        </div>
      </div>
    </div>
  );
};

export default ProfileImages;
