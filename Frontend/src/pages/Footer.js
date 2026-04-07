import React from "react";
import { Heart, Users, ExternalLink } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-slate-200 text-black pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Mission Column */}
          <div className="space-y-4">
            <h4 className="text-black font-bold text-lg">Our Mission</h4>
            <p className="text-sm leading-relaxed text-slate-400">
              Developed as exit exam preparation platform for Software Engineering
              students at Mekdela Amba University. Our goal is to support student for upcoming 
              exit exam through 14 courses quality-assured question banks .
            </p>
          </div>

          {/* Team Column */}
          <div className="space-y-4">
            <h4 className="text-black font-bold text-black flex items-center gap-2">
              <Users size={20} className="text-black" /> Developed By
            </h4>
            <ul className="text-sm space-y-2 text-slate-400">
              <li className="hover:text-white transition-colors cursor-default">
                MAU SWE Department
              </li>
              <li className="hover:text-white transition-colors cursor-default">
                MERN Stack Development
              </li>
              
            </ul>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-black font-bold text-lg">Resource Links</h4>
            <div className="flex flex-col gap-2 text-sm">
              <a
                href="www.mkau.edu.et"
                className="flex items-center gap-1 hover:text-blue-400 transition-colors"
              >
                MAU Official Website <ExternalLink size={14} />
              </a>
              <a
                href="#c"
                className="flex items-center gap-1 hover:text-blue-400 transition-colors"
              >
                Ministry of Education Portal <ExternalLink size={14} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs">
          <p>© 2026 Mekdela Amba University Department of SWE. All Rights Reserved.</p>
          <p className="flex items-center gap-1.5 font-medium">
            Made with <Heart size={14} className="text-red-500 fill-red-500" />{" "}
            by MAU SWE Staff
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
