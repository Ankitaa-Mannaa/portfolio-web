// pages/PortfolioBuild.jsx
import React, { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import PortfolioPreview from "../components/preview/PortfolioPreview";
import { Save, Eye, Download, Plus, Trash2, Menu } from "lucide-react";

/** Small helpers */
const Input = ({ icon, ...props }) => (
  <div className="relative group">
    {icon && <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-blue-500 transition-colors">{icon}</div>}
    <input
      {...props}
      className={`w-full px-4 ${icon ? "pl-10" : ""} py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none hover:border-gray-300 ${props.className || ""}`}
    />
  </div>
);

const TextArea = (props) => (
  <textarea
    {...props}
    className={`w-full px-4 py-3 bg-white border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all outline-none resize-none hover:border-gray-300 ${props.className || ""}`}
  />
);

const Button = ({ variant = "primary", children, icon, ...props }) => {
  const baseClasses =
    "px-5 py-2.5 rounded-xl font-medium transition-all duration-200 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed";
  const variants = {
    primary:
      "bg-gradient-to-r from-blue-600 to-blue-700 text-white hover:from-blue-700 hover:to-blue-800 shadow-lg shadow-blue-500/25 hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5",
    secondary: "bg-white border border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300 shadow-sm hover:shadow",
    danger: "bg-red-50 text-red-600 hover:bg-red-100 border border-red-200 hover:border-red-300",
    ghost: "text-gray-600 hover:bg-gray-100",
  };

  return (
    <button className={`${baseClasses} ${variants[variant]}`} {...props}>
      {icon}
      {children}
    </button>
  );
};

const FormSection = ({ title, description, children, icon, id }) => (
  <div id={id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition-shadow">
    <div className="bg-gradient-to-r from-gray-50 via-white to-gray-50 border-b border-gray-100 px-8 py-5">
      <div className="flex items-center gap-3">
        {icon && <div className="text-blue-600 bg-blue-50 p-2 rounded-xl">{icon}</div>}
        <div>
          <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
          {description && <p className="text-sm text-gray-500 mt-0.5">{description}</p>}
        </div>
      </div>
    </div>
    <div className="p-8">{children}</div>
  </div>
);

const ItemCard = ({ children, className = "" }) => (
  <div className={`p-5 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-blue-200 hover:shadow-md transition-all ${className}`}>
    {children}
  </div>
);

function setByPath(obj, path, val) {
  const keys = path.split(".");
  const next = { ...obj };
  let cur = next;
  keys.forEach((k, i) => {
    if (i === keys.length - 1) cur[k] = val;
    else
      (cur[k] = Array.isArray(cur[k]) ? [...cur[k]] : { ...(cur[k] || {}) }),
        (cur = cur[k]);
  });
  return next;
}

export default function PortfolioBuild() {
  const previewRef = useRef(null);

  const navigate = useNavigate();

  const [data, setData] = useState({
    name: "",
    title: "",
    bio: "",
    hero: {
      headline: "Web Developer + UX Designer",
      subheadline:
        "I break down complex user experience problems to create integrity-focused solutions.",
      ctaText: "Download CV",
      cvLink: "",
      profileImageUrl: "",
      bigWatermark: "HI",
    },
    socials: { linkedin: "", github: "", facebook: "" },
    stats: [
      { value: "14", label: "Years of Experience", sub: "" },
      { value: "50+", label: "Project Completed", sub: "" },
      { value: "1.5K", label: "Happy Clients", sub: "" },
    ],
    services: [
      {
        title: "Web Development",
        description:
          "Qualitative and quantitative research to understand user needs, behaviors, and pain points.",
        featured: true,
        icon: "arrow-up-right",
      },
    ],
    works: {
      categories: ["All", "Apps", "Content", "UX/UI"],
      items: [
        {
          title: "Creative Agency A",
          imageUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
          projectLink: "",
          category: "Apps",
          description: "Developed a full-stack branding platform focusing on responsive design and brand identity consistency."
        },
        {
          title: "App Redesign Concept",
          imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800",
          projectLink: "https://github.com/Ankitaa-Mannaa/chat-tool/pull/1",
          category: "UX/UI",
          description: "Developed a full-stack branding platform focusing on responsive design and brand identity consistency."
        },
      ],
    },
    experience: [
      {
            range: "2022 – Present",
            title: "Senior Developer",
            org: "TechVision Labs",
            description: "Leading a team of 5 to build scalable web apps using React and Node.js."
            },
    ],
    education: [
      { range: "2020 – 2023", title: "PROGRAMMING COURSE", org: "Harvard University", location: "" },
    ],
    skills: [
      { name: "React", percent: 89, iconUrl: "" },
      { name: "JavaScript", percent: 93, iconUrl: "" },
    ],
    blogs: [
      {
        tag: "TECHNOLOGY",
        date: "May 10, 2024",
        title: "Digital Marketo To Their New Office.",
        imageUrl: "",
        excerpt: "",
      },
    ],
    contact: {
      phone: "+01 123 654 8096",
      email: "gerolddesign@mail.com",
      addressLine1: "Warne Park Street Pine,",
      addressLine2: "FL 33157, New York",
      formIntro:
        "I design and code beautifully simple things and I love what I do.",
    },
  });

  const handleRootChange = (e) => {
    const { name, value } = e.target;
    setData({ ...data, [name]: value });
  };

  const handlePathChange = (path) => (e) =>
    setData((prev) => setByPath(prev, path, e.target.value));

  const addItem = (path, blank) =>
    setData((prev) => {
      const list = path.split(".").reduce((o, k) => o[k], prev);
      const updated = [...list, blank];
      return setByPath(prev, path, updated);
    });

  const updateItem = (path, idx, key) => (e) =>
    setData((prev) => {
      const list = path
        .split(".")
        .reduce((o, k) => o[k], prev)
        .map((x, i) => (i === idx ? { ...x, [key]: e.target.value } : x));
      return setByPath(prev, path, list);
    });

  const removeItem = (path, idx) =>
    setData((prev) => {
      const list = path
        .split(".")
        .reduce((o, k) => o[k], prev)
        .filter((_x, i) => i !== idx);
      return setByPath(prev, path, list);
    });

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Top action row with glassmorphism effect */}
        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-2xl shadow-lg p-6 sticky top-6 z-10">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-900 to-gray-500 bg-clip-text text-transparent">Portfolio Editor</h1>
              <p className="text-sm text-gray-500 mt-1">Build your professional portfolio with ease</p>
            </div>
            <div className="flex gap-3">
              <Button
                variant="secondary"
                icon={<Eye size={18} />}
                onClick={() => {
                  // Pass full form data to preview page via history state
                  navigate("/preview", { state: { portfolioData: data } });
                }}
              >
                Preview
              </Button>
              <Button variant="primary" icon={<Save size={18} />}>
                Save Changes
              </Button>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <FormSection title="Personal Information" description="Tell us about yourself" id="personal-info">
          <div className="space-y-6">
            <div className="grid lg:grid-cols-2 gap-4">
              <Input name="name" placeholder="Full Name" value={data.name} onChange={handleRootChange} />
              <Input name="title" placeholder="Your Title" value={data.title} onChange={handleRootChange} />
            </div>
            <TextArea name="bio" placeholder="Short Bio" className="h-24" value={data.bio} onChange={handleRootChange} />

            <div className="pt-6 border-t border-gray-200">
              <h3 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
                Hero Section
              </h3>
              <div className="grid lg:grid-cols-2 gap-4">
                <Input placeholder="Hero Headline" value={data.hero.headline} onChange={handlePathChange("hero.headline")} />
                <Input placeholder="Watermark (e.g., HI)" value={data.hero.bigWatermark} onChange={handlePathChange("hero.bigWatermark")} />
                <TextArea placeholder="Hero Subheadline" className="lg:col-span-2 h-20" value={data.hero.subheadline} onChange={handlePathChange("hero.subheadline")} />
                <Input placeholder="CTA Button Text" value={data.hero.ctaText} onChange={handlePathChange("hero.ctaText")} />
                <Input placeholder="CV Link (URL)" value={data.hero.cvLink} onChange={handlePathChange("hero.cvLink")} />
                <Input placeholder="Profile Image URL" className="lg:col-span-2" value={data.hero.profileImageUrl} onChange={handlePathChange("hero.profileImageUrl")} />
              </div>
            </div>
          </div>
        </FormSection>

        {/* Social Links */}
          <FormSection
            title="Social Links"
            description="Connect your social profiles"
            id="social-links"
          >
            <div className="space-y-4">
              {Object.entries(data.socials || {}).map(([key, value], i) => (
                <ItemCard key={i}>
                  <div className="grid lg:grid-cols-2 gap-3">
                    <Input
                      placeholder="Platform Name (e.g., Twitter, Behance)"
                      value={key}
                      onChange={(e) => {
                        const newKey = e.target.value.trim();
                        if (!newKey) return;
                        const newSocials = { ...data.socials };
                        delete newSocials[key];
                        newSocials[newKey] = value;
                        setData({ ...data, socials: newSocials });
                      }}
                    />
                    <Input
                      placeholder="Profile URL"
                      value={value}
                      onChange={(e) => {
                        const newSocials = { ...data.socials, [key]: e.target.value };
                        setData({ ...data, socials: newSocials });
                      }}
                    />
                  </div>
                  <div className="mt-5">
                  <Button variant="danger" 
                    onClick={() => {
                      const newSocials = { ...data.socials };
                      delete newSocials[key];
                      setData({ ...data, socials: newSocials });
                    }}
                     icon={<Trash2 size={14} />}>
                    Remove
                  </Button>
                  </div>
                </ItemCard>
              ))}

              <Button
                variant="secondary"
                onClick={() => {
                  const newSocials = { ...data.socials, "": "" };
                  setData({ ...data, socials: newSocials });
                }}
                icon={<Plus size={16} />}
              >
                Add Social Link
              </Button>
            </div>
          </FormSection>

        {/* Statistics */}
        <FormSection title="Statistics" description="Showcase your achievements" id="statistics">
          <div className="space-y-4">
            {data.stats.map((s, i) => (
              <ItemCard key={i}>
                <div className="grid lg:grid-cols-3 gap-3">
                  <Input placeholder="Value (e.g., 14, 50+)" value={s.value} onChange={updateItem("stats", i, "value")} />
                  <Input placeholder="Label" value={s.label} onChange={updateItem("stats", i, "label")} />
                  <Input placeholder="Sub Label (optional)" value={s.sub} onChange={updateItem("stats", i, "sub")} />
                </div>
                <div className="mt-5">
                  <Button variant="danger" 
                    onClick={() => removeItem("stats", i)}
                     icon={<Trash2 size={14} />}>
                    Remove
                  </Button>
                  </div>
              </ItemCard>
            ))}
            <Button variant="secondary" onClick={() => addItem("stats", { value: "", label: "", sub: "" })} icon={<Plus size={16} />}>
              Add Statistic
            </Button>
          </div>
        </FormSection>

        {/* Services */}
        <FormSection title="Services" description="What you offer to clients" id="services">
          <div className="space-y-4">
            {data.services.map((svc, i) => (
              <ItemCard key={i}>
                <div className="grid lg:grid-cols-2 gap-4">
                  <Input placeholder="Service Title" value={svc.title} onChange={updateItem("services", i, "title")} />
                  <TextArea placeholder="Description" className="lg:col-span-2 h-20" value={svc.description} onChange={updateItem("services", i, "description")} />
                </div>
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-gray-200">
                  <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={!!svc.featured}
                      onChange={(e) => {
                        const arr = [...data.services];
                        arr[i] = { ...arr[i], featured: e.target.checked };
                        setData({ ...data, services: arr });
                      }}
                      className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                    />
                    Featured Service
                  </label>
                  <Button variant="danger" onClick={() => removeItem("services", i)} icon={<Trash2 size={14} />}>
                    Remove
                  </Button>
                </div>
              </ItemCard>
            ))}
            <Button variant="secondary" onClick={() => addItem("services", { title: "", description: "", featured: false })} icon={<Plus size={16} />}>
              Add Service
            </Button>
          </div>
        </FormSection>

        {/* Portfolio */}
<FormSection title="Portfolio Works" description="Showcase your projects" id="portfolio">
  <div className="space-y-6">
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-2">
        Categories
      </label>
      <TextArea
        placeholder='Comma-separated (e.g., "All, Apps, Branding, Content, UX/UI")'
        value={data.works.categories.join(", ")}
        onChange={(e) =>
          setData({
            ...data,
            works: {
              ...data.works,
              categories: e.target.value
                .split(",")
                .map((x) => x.trim())
                .filter(Boolean),
            },
          })
        }
        className="h-16"
      />
    </div>

    <div className="space-y-4">
      <h3 className="font-semibold text-gray-900 flex items-center gap-2">
        <div className="w-1 h-5 bg-blue-600 rounded-full"></div>
        Projects
      </h3>

      {data.works.items.map((w, i) => (
        <ItemCard key={i}>
          <div className="grid lg:grid-cols-4 gap-3">
            <Input
              placeholder="Project Title"
              value={w.title}
              onChange={(e) => {
                const arr = [...data.works.items];
                arr[i] = { ...arr[i], title: e.target.value };
                setData({ ...data, works: { ...data.works, items: arr } });
              }}
            />
            <Input
              placeholder="Image URL"
              value={w.imageUrl}
              onChange={(e) => {
                const arr = [...data.works.items];
                arr[i] = { ...arr[i], imageUrl: e.target.value };
                setData({ ...data, works: { ...data.works, items: arr } });
              }}
            />
            <Input
              placeholder="Category"
              value={w.category}
              onChange={(e) => {
                const arr = [...data.works.items];
                arr[i] = { ...arr[i], category: e.target.value };
                setData({ ...data, works: { ...data.works, items: arr } });
              }}
            />
            <Input
              placeholder="Project Link (URL)"
              value={w.projectLink || ""}
              onChange={(e) => {
                const arr = [...data.works.items];
                arr[i] = { ...arr[i], projectLink: e.target.value };
                setData({ ...data, works: { ...data.works, items: arr } });
              }}
            />
          </div>

          {/* 🆕 Project Description */}
          <TextArea
            placeholder="Short description about this project (what it does, tools used, key impact)"
            className="mt-4 h-20"
            value={w.description || ""}
            onChange={(e) => {
              const arr = [...data.works.items];
              arr[i] = { ...arr[i], description: e.target.value };
              setData({ ...data, works: { ...data.works, items: arr } });
            }}
          />

          <div className="mt-5">
            <Button
              variant="danger"
              onClick={() => {
                const arr = data.works.items.filter((_x, idx) => idx !== i);
                setData({ ...data, works: { ...data.works, items: arr } });
              }}
              icon={<Trash2 size={14} />}
            >
              Remove
            </Button>
          </div>
        </ItemCard>
      ))}

      <Button
        variant="secondary"
        onClick={() =>
          setData({
            ...data,
            works: {
              ...data.works,
              items: [
                ...data.works.items,
                {
                  title: "",
                  imageUrl: "",
                  category: "",
                  projectLink: "",
                  description: "",
                },
              ],
            },
          })
        }
        icon={<Plus size={16} />}
      >
        Add Project
      </Button>
    </div>
  </div>
</FormSection>

         {/* Experience */}
        <FormSection title="Experience" description="Your work history" id="experience">
          <div className="space-y-4">
            {data.experience.map((e, i) => (
              <ItemCard key={i}>
                <div className="grid lg:grid-cols-4 gap-3">
                  <Input
                    placeholder="Time Range"
                    value={e.range}
                    onChange={updateItem("experience", i, "range")}
                  />
                  <Input
                    placeholder="Job Title"
                    value={e.title}
                    onChange={updateItem("experience", i, "title")}
                  />
                  <Input
                    placeholder="Organization"
                    value={e.org}
                    onChange={updateItem("experience", i, "org")}
                  />
                  <Input
                    placeholder="Location (optional)"
                    value={e.location || ""}
                    onChange={updateItem("experience", i, "location")}
                  />
                </div>

                <TextArea
                  placeholder="Describe your role, key responsibilities, and achievements"
                  className="mt-4 h-20"
                  value={e.description || ""}
                  onChange={updateItem("experience", i, "description")}
                />
                <div className="mt-5">
                 <Button variant="danger" 
                 onClick={() => removeItem("experience", i)}
                     icon={<Trash2 size={14} />}>
                    Remove
                  </Button>
                </div>
              </ItemCard>
            ))}

            <Button
              variant="secondary"
              onClick={() =>
                addItem("experience", {
                  range: "",
                  title: "",
                  org: "",
                  location: "",
                  description: "",
                })
              }
              icon={<Plus size={16} />}
            >
              Add Experience
            </Button>
          </div>
        </FormSection>

        {/* Education */}
        <FormSection title="Education" description="Your academic background" id="education">
          <div className="space-y-4">
            {data.education.map((e, i) => (
              <ItemCard key={i}>
                <div className="grid lg:grid-cols-3 gap-3">
                  <Input placeholder="Time Range" value={e.range} onChange={updateItem("education", i, "range")} />
                  <Input placeholder="Course/Degree" value={e.title} onChange={updateItem("education", i, "title")} />
                  <Input placeholder="Institute" value={e.org} onChange={updateItem("education", i, "org")} />
                </div>
                <div className="mt-5">
                 <Button variant="danger" 
                    onClick={() => removeItem("education", i)}
                     icon={<Trash2 size={14} />}>
                    Remove
                  </Button>
                </div>
              </ItemCard>
            ))}
            <Button variant="secondary" onClick={() => addItem("education", { range: "", title: "", org: "" })} icon={<Plus size={16} />}>
              Add Education
            </Button>
          </div>
        </FormSection>

        {/* Skills */}
        <FormSection title="Skills" description="Your technical expertise" id="skills">
          <div className="space-y-4">
            {data.skills.map((s, i) => (
              <ItemCard key={i}>
                <div className="grid lg:grid-cols-3 gap-3">
                  <Input placeholder="Skill Name" value={s.name} onChange={updateItem("skills", i, "name")} />
                  <Input
                    type="number"
                    placeholder="Proficiency (0-100)"
                    value={s.percent}
                    onChange={updateItem("skills", i, "percent")}
                    min="0"
                    max="100"
                  />
                  <Input placeholder="Icon URL (optional)" value={s.iconUrl || ""} onChange={updateItem("skills", i, "iconUrl")} />
                </div>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex-1 bg-gray-200 rounded-full h-2.5 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-blue-500 to-blue-600 h-2.5 rounded-full transition-all duration-300"
                      style={{ width: `${Math.min(100, Math.max(0, s.percent || 0))}%` }}
                    />
                  </div>
                  <span className="text-sm font-semibold text-gray-700 min-w-[45px] text-right">{s.percent}%</span>
                </div>
                <div className="mt-5">
                 <Button variant="danger" 
                    onClick={() => removeItem("skills", i)}
                     icon={<Trash2 size={14} />}>
                    Remove
                  </Button>
                </div>
              </ItemCard>
            ))}
            <Button variant="secondary" onClick={() => addItem("skills", { name: "", percent: 0, iconUrl: "" })} icon={<Plus size={16} />}>
              Add Skill
            </Button>
          </div>
        </FormSection>

        {/* Blogs */}
        {data.blogs?.length > 0 && (
          <FormSection title="Blog Posts" description="Recent articles and insights" id="blog-posts">
            <div className="space-y-4">
              {data.blogs.map((b, i) => (
                <ItemCard key={i}>
                  <div className="grid lg:grid-cols-5 gap-3">
                    <Input placeholder="Tag" value={b.tag} onChange={updateItem("blogs", i, "tag")} />
                    <Input placeholder="Date" value={b.date} onChange={updateItem("blogs", i, "date")} />
                    <Input className="lg:col-span-2" placeholder="Title" value={b.title} onChange={updateItem("blogs", i, "title")} />
                    <Input placeholder="Image URL" value={b.imageUrl} onChange={updateItem("blogs", i, "imageUrl")} />
                    <TextArea className="lg:col-span-5 h-20" placeholder="Excerpt (optional)" value={b.excerpt || ""} onChange={updateItem("blogs", i, "excerpt")} />
                  </div>
                  <div className="mt-5">
                  <Button variant="danger" 
                    onClick={() => removeItem("blogs", i)}
                     icon={<Trash2 size={14} />}>
                    Remove
                  </Button>
                  </div>
                </ItemCard>
              ))}
              <Button variant="secondary" onClick={() => addItem("blogs", { tag: "", date: "", title: "", imageUrl: "", excerpt: "" })} icon={<Plus size={16} />}>
                Add Blog Post
              </Button>
            </div>
          </FormSection>
        )}

        {/* Contact */}
        <FormSection title="Contact Information" description="How people can reach you" id="contact">
          <div className="grid lg:grid-cols-2 gap-4">
            <Input placeholder="Phone Number" value={data.contact.phone} onChange={handlePathChange("contact.phone")} />
            <Input placeholder="Email Address" value={data.contact.email} onChange={handlePathChange("contact.email")} />
            <Input className="lg:col-span-2" placeholder="Address Line 1" value={data.contact.addressLine1} onChange={handlePathChange("contact.addressLine1")} />
            <Input className="lg:col-span-2" placeholder="Address Line 2" value={data.contact.addressLine2} onChange={handlePathChange("contact.addressLine2")} />
            <TextArea className="lg:col-span-2 h-20" placeholder="Contact form introduction" value={data.contact.formIntro} onChange={handlePathChange("contact.formIntro")} />
          </div>
        </FormSection>

        <div ref={previewRef} className="hidden">
          <PortfolioPreview data={data} />
        </div>
      </div>
    </div>
  );
}