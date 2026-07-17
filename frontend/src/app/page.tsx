'use client';
import React, { useEffect, useState } from 'react';
import { SceneManager } from '@/components/web3d/SceneManager';
import { Heading, Subheading, Text } from '@/components/ui/Typography';
import { fetchContent } from '@/lib/api';

export default function Home() {
  const [cmsData, setCmsData] = useState<any>(null);

  useEffect(() => {
    const loadData = async () => {
      const data = await fetchContent();
      setCmsData(data);
    };
    loadData();
  }, []);

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-black">
      <SceneManager />

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen pointer-events-none p-6">
        <div className="glass-panel p-10 max-w-3xl text-center flex flex-col gap-6 pointer-events-auto">
          {cmsData ? (
            <>
              <Heading className="text-[var(--color-titan-gold)]">{cmsData.hero_title}</Heading>
              <Subheading>{cmsData.hero_subtitle}</Subheading>
              <div className="w-16 h-1 bg-[var(--color-titan-red)] mx-auto my-4 rounded-full" />
              <Text>
                {cmsData.founder_role}
              </Text>
            </>
          ) : (
            <Text>Loading Interface...</Text>
          )}
        </div>
        
        <div className="absolute bottom-10 animate-pulse text-gray-500 font-light tracking-widest text-sm pointer-events-none">
          EXPLORE 360 ENVIRONMENT
        </div>
      </div>
    </main>
  );
}
