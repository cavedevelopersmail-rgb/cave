// src/components/ProjectDetails.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import projects from "../data/projects";
import { useLanguage } from "../contexts/LanguageContext";

const ProjectDetails = () => {
  const { id } = useParams();
  const { t } = useLanguage();
  const project = projects.find((p) => p.id === parseInt(id));

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold mb-4">{t("projectNotFound")}</h2>
          <Link to="/" className="text-blue-600 hover:underline">
            {t("backToHome")}
          </Link>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen py-16 bg-white dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          to="/#portfolio"
          className="inline-flex items-center text-blue-600 hover:text-blue-800 dark:text-cyan-400 dark:hover:text-cyan-300 mb-8"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {t("backToPortfolio")}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <div>
            <div className="mb-6 rounded-2xl overflow-hidden shadow-lg">
              <img
                src={project.images[0]}
                alt={project.title}
                className="w-full h-auto object-cover"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              {project.images.slice(1).map((img, index) => (
                <div
                  key={index}
                  className="rounded-xl overflow-hidden shadow-md"
                >
                  <img
                    src={img}
                    alt={`${project.title} - ${index + 1}`}
                    className="w-full h-48 object-cover"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Project Details */}
          <div>
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center justify-between mb-6">
                <span className="bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-cyan-400 px-3 py-1 rounded-full text-sm font-medium">
                  {project.category}
                </span>
              </div>

              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                {project.title}
              </h1>

              <div
                className="prose dark:prose-invert max-w-none mb-6"
                dangerouslySetInnerHTML={{ __html: project.content }}
              />

              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">
                  {t("technologiesUsed")}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-3 py-1 rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex space-x-4">
                <button className="flex items-center bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  <ExternalLink className="w-5 h-5 mr-2" />
                  {t("liveDemo")}
                </button>
                <button className="flex items-center bg-gray-800 hover:bg-gray-900 text-white px-6 py-3 rounded-lg font-medium transition-colors">
                  <Github className="w-5 h-5 mr-2" />
                  {t("viewCode")}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectDetails;
