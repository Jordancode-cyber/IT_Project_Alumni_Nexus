import { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronDown, ChevronUp } from 'lucide-react';

// Import Figma assets
import imgProfileImage from '../imports/figma:asset/53061a5ebd6f2d5cd3890e36f5878307a7982428.png';
import imgChapel1 from '../imports/figma:asset/5904a605c0e89f3abd2f848db6cb1aaa315d5663.png';
import imgChapel2 from '../imports/figma:asset/4493252b81980bab661c28ea3b0694df32acf61a.png';
import imgChapel3 from '../imports/figma:asset/b194bdb84726a58d5e7a25910dc12ca6ee2f53b3.png';
import imgChapel4 from '../imports/figma:asset/5e57c1ae88bfdc507799ae8383125a2012e8358a.png';
import imgChapel5 from '../imports/figma:asset/54afca9960b998f0503c25cef664e0ed211bc8ef.png';
import imgChapel6 from '../imports/figma:asset/c2396258fcb846af8baeeb92332fe3d3fe57abfb.png';

interface FeedPost {
  id: string;
  title: string;
  description: string;
  image: string;
  fullDescription?: string;
}

const feedPosts: FeedPost[] = [
  {
    id: '1',
    title: 'Proud Alumni',
    description: 'UCU Alumni students share their stories on how UCU turned their lives around propelling them not only in their drive for academic excellence but life as a whole.',
    image: imgChapel4,
    fullDescription: 'Alumni from various industries share how their mentorship experiences at UCU shaped their careers. From tech entrepreneurs to medical professionals, these stories inspire current students to embrace mentorship opportunities.'
  },
  {
    id: '2',
    title: 'Graduation',
    description: 'Uniqueness in every step and every style this is proof as bright colors decorate students as the clinch momenta milestones during graduation.',
    image: imgChapel3,
    fullDescription: 'Graduation represents the culmination of years of hard work and mentorship. Our alumni network continues to support graduates as they transition into their professional careers.'
  },
  {
    id: '3',
    title: 'Victory with Samantha',
    description: 'Here at UCU, performance is everything and that is proof of work right from the ones on top. Samantha is a testament of proof to this formula.',
    image: imgChapel2,
    fullDescription: 'Samantha Johnson, a recent graduate, credits her success to the mentorship program. She now works at a Fortune 500 company and continues to mentor current students.'
  },
  {
    id: '4',
    title: 'UCU-Chapel',
    description: 'This beautiful scenery is what welcomes every individual be it student or individual, its like an invitation to join the best university in the heart of Uganda.',
    image: imgChapel1,
    fullDescription: 'The chapel serves as a meeting point where students and alumni connect. Regular networking events and mentorship sessions are held here, fostering a strong community bond.'
  },
  {
    id: '5',
    title: 'VC Says it All',
    description: 'The VC "Canon. Prof. Aaron Mushengyezi" saying that everyone deserves a chance be be rewarded for the work well done at the end.',
    image: imgChapel5,
    fullDescription: 'The Vice Chancellor emphasizes the importance of mentorship in academic and personal development. The university\'s commitment to connecting students with successful alumni has produced remarkable results.'
  },
  {
    id: '6',
    title: 'Trusting the process',
    description: 'Students still look forward and believe that their academic struggles for excellence will forever be fulfilled as long as the keep focused on the goal ahead.',
    image: imgChapel6,
    fullDescription: 'Success doesn\'t happen overnight. Through consistent mentorship and dedication, students learn to trust the process and build meaningful relationships that last beyond graduation.'
  }
];

export function Feed() {
  const [expandedPosts, setExpandedPosts] = useState<Set<string>>(new Set());

  const toggleExpand = (postId: string) => {
    setExpandedPosts(prev => {
      const newSet = new Set(prev);
      if (newSet.has(postId)) {
        newSet.delete(postId);
      } else {
        newSet.add(postId);
      }
      return newSet;
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Feed Content */}
      <div className="px-4 py-6 space-y-6">
        {feedPosts.map((post) => {
          const isExpanded = expandedPosts.has(post.id);
          
          return (
            <Card key={post.id} className="bg-white border-[0.2px] border-[#757575] overflow-hidden">
              <CardContent className="p-0">
                {/* Image */}
                <div className="relative w-full h-[160px] overflow-hidden">
                  <ImageWithFallback
                    src={post.image}
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Content */}
                <div className="p-4 space-y-3">
                  {/* Title */}
                  <h3 className="font-semibold text-[24px] text-[#1e1e1e] leading-[1.2] tracking-[-0.48px]">
                    {post.title}
                  </h3>

                  {/* Description */}
                  <p className="font-normal text-[16px] text-[#757575] leading-[1.4]">
                    {post.description}
                  </p>

                  {/* Expanded Description */}
                  {isExpanded && post.fullDescription && (
                    <p className="font-normal text-[16px] text-[#757575] leading-[1.4] pt-2 border-t border-gray-200">
                      {post.fullDescription}
                    </p>
                  )}

                  {/* Read More Button */}
                  {post.fullDescription && (
                    <button
                      onClick={() => toggleExpand(post.id)}
                      className="flex items-center gap-1 text-sm text-blue-600 hover:text-blue-700 transition-colors mt-2"
                    >
                      {isExpanded ? (
                        <>
                          <span>Read less</span>
                          <ChevronUp className="w-4 h-4" />
                        </>
                      ) : (
                        <>
                          <span>Read more</span>
                          <ChevronDown className="w-4 h-4" />
                        </>
                      )}
                    </button>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}

        {/* End of Feed */}
        <div className="text-center py-4">
          <p className="text-xs text-gray-500">You've reached the end of the feed</p>
        </div>
      </div>
    </div>
  );
}
