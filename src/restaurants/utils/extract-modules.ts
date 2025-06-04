
export interface ExtractedModule {
  id: string;
  moduleKey: string;
  trainingTitle: string;
  trainingId: string;
  moduleTitle: string;
  questionsCount: number;
  questions: any[];
  moduleData: any;
  status: string;
  originalModuleId: string;
  difficulty?: string;
  role?: string;
  createdBy?: string;
  createdAt?: string;
}

export function extractModulesFromTrainings(apiResponse: any): ExtractedModule[] {
  const allModules: ExtractedModule[] = [];
  
  // Verificar si la respuesta tiene la estructura esperada
  if (!apiResponse?.data || !Array.isArray(apiResponse.data)) {
    // console.warn('extractModulesFromTrainings: Invalid API response structure');
    return allModules;
  }
  
  apiResponse.data.forEach((training: any) => {
    // Verificar si el training tiene módulos válidos
    if (!training.modules || !Array.isArray(training.modules) || training.modules.length === 0) {
      return;
    }
    
    training.modules.forEach((module: any) => {
      // Verificar que no sea "No Data" y que tenga contenido válido
      if (module.notFound || 
          !module.content || 
          !module.content.content || 
          !module.content.content.modulos) {
        // console.log(`Skipping module with no data for training: ${training.titleTraining}`);
        return;
      }
      
      const modulos = module.content.content.modulos;
      const questionsByModule = module.questionsByModule || {};
      
      // Iterar sobre cada módulo
      Object.keys(modulos).forEach(moduleKey => {
        const moduleData = modulos[moduleKey];
        const questions = questionsByModule[moduleKey] || [];
        
        allModules.push({
          id: `${module.id}_${moduleKey}`,
          moduleKey: moduleKey,
          trainingTitle: training.titleTraining,
          trainingId: training.id,
          moduleTitle: moduleData.titulo || `Módulo ${moduleKey}`,
          questionsCount: questions.length,
          questions: questions,
          moduleData: moduleData,
          status: training.status || 'draft',
          originalModuleId: module.id,
          difficulty: training.difficulty,
          role: training.role,
          createdBy: training.createdBy,
          createdAt: training.createdAt
        });
      });
    });
  });
  
  // console.log(`Extracted ${allModules.length} modules from ${apiResponse.data.length} trainings`);
  return allModules;
}

// Funciones auxiliares para filtrar módulos
export function getModulesByTraining(modules: ExtractedModule[], trainingId: string): ExtractedModule[] {
  return modules.filter(module => module.trainingId === trainingId);
}

export function getModulesByStatus(modules: ExtractedModule[], status: string): ExtractedModule[] {
  return modules.filter(module => module.status === status);
}

export function getModulesByRole(modules: ExtractedModule[], role: string): ExtractedModule[] {
  return modules.filter(module => module.role === role);
}

export function searchModulesByTitle(modules: ExtractedModule[], searchTerm: string): ExtractedModule[] {
  const term = searchTerm.toLowerCase();
  return modules.filter(module => 
    module.moduleTitle.toLowerCase().includes(term) ||
    module.trainingTitle.toLowerCase().includes(term)
  );
}

export function getModulesStatistics(modules: ExtractedModule[]) {
  const totalModules = modules.length;
  const totalQuestions = modules.reduce((sum, module) => sum + module.questionsCount, 0);
  const uniqueTrainings = new Set(modules.map(m => m.trainingId)).size;
  const averageQuestions = totalModules > 0 ? Math.round(totalQuestions / totalModules) : 0;
  
  const statusCounts = modules.reduce((acc, module) => {
    acc[module.status] = (acc[module.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);
  
  return {
    totalModules,
    totalQuestions,
    uniqueTrainings,
    averageQuestions,
    statusCounts
  };
}