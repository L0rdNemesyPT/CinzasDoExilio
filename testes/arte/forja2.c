#include "motor.h"
#include "antigas.h"
#include "motivos.h"
#include "armas.h"
#include "roupa.h"
#include "resto.h"
#include "materia.h"
#include "figuras.h"
static Cena FA[]={f_espada,f_maca,f_machado,f_martelo,f_arco,f_besta,f_varinha,f_cajado,f_bordao,f_lanca,f_talisma,f_elmo,f_capuz,f_diadema,f_couraca,f_gibao,f_manto,f_luvas,f_botas,f_escudo,f_aljava,f_foco,f_cinto,f_amuleto,f_anel,f_frasco,f_joia,f_runa,f_orbe,f_orb2,f_ess,f_om,f_selo,f_caco,f_coisa,f_medalha,f_fig};
static const char*NA[]={"espada","maca","machado","martelo","arco","besta","varinha","cajado","bordao","lanca","talisma","elmo","capuz","diadema","couraca","gibao","manto","luvas","botas","escudo","aljava","foco","cinto","amuleto","anel","frasco","joia","runa","orbe","orb2","ess","om","selo","caco","coisa","medalha","fig"};
static Cena base_;static void tudo(V p){base_(p);if(NM)motivos(p);}
int main(int c,char**w){int S=atoi(w[1]);KEY=nor(v(-.52f,.74f,.62f));RIM=nor(v(.86f,.18f,-.30f));char L[4000];while(fgets(L,sizeof L,stdin)){char*F[12];int n=0;for(char*t=L;n<12;){F[n++]=t;char*b=strchr(t,'|');if(!b)break;*b=0;t=b+1;}if(n<8)continue;
 mats();Ts=1;VE=0;NM=0;memset(Q,0,sizeof Q);base_=0;for(unsigned i=0;i<sizeof FA/sizeof*FA;i++)if(!strcmp(F[1],NA[i]))base_=FA[i];if(!base_){fprintf(stderr,"? %s\n",F[1]);continue;}
 sscanf(F[2],"%d %d %d %d %d %d %d %d %d %d",Q,Q+1,Q+2,Q+3,Q+4,Q+5,Q+6,Q+7,Q+8,Q+9);sscanf(F[3],"%f %f %f %f",&Ya,&Pi,&Ro,&Zo);
 for(char*t=F[4];*t;){int m;float r,g,b,e;if(sscanf(t,"%d %f %f %f %f",&m,&r,&g,&b,&e)==5){if(m==99){VE=e;VEc=v(r,g,b);}else{MT[m].c=v(r,g,b);if(e>=0)MT[m].em=e;}}t=strchr(t,';');if(!t)break;t++;}
 for(char*t=F[5];*t;){Mot m;if(sscanf(t,"%d %f %f %f %f %d %f %f %d",&m.id,&m.x,&m.y,&m.z,&m.s,&m.sim,&m.a,&m.b,&m.se)==9&&NM<8)MM[NM++]=m;t=strchr(t,';');if(!t)break;t++;}
 GLf=0;sscanf(F[6],"%f %f %f %f %f %f %f",&Of.x,&Of.y,&Of.z,&GLc.x,&GLc.y,&GLc.z,&GLf);if(*F[7]&&*F[7]!='\n'){F[7][strcspn(F[7],"\n")]=0;FILE*f=fopen(F[7],"rb");if(f){fread(SMB,4,64*64,f);fclose(f);}}
 cena=tudo;vidro=base_==f_frasco?f_fr_v:0;A1=Q[0];A2=Q[1];int a1=A1;if(base_==f_orbe)A2=Q[0]-20;unsigned char*o=malloc(S*S*4),*le=malloc(S*S);
 /* enquadrar: uma passagem pequena mede a peça e ajusta zoom e centro */
 SX=SY=0;if(Zo>0){float z0=Zo;Zo=.50f;int s=96;static unsigned char m[96*96*4],l[96*96];
#pragma omp parallel for schedule(dynamic,2)
 for(int j=0;j<s;j++)for(int i=0;i<s;i++)A1=a1,px(s,i,j,m+(j*s+i)*4,l+j*s+i);
 int x0=s,x1=0,y0=s,y1=0;for(int j=0;j<s;j++)for(int i=0;i<s;i++)if(m[(j*s+i)*4+3]>60){if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j;}if(x1>=x0){float u=1.12f/Zo*2/s;float w=(x1-x0+1.6f)*u,h=(y1-y0+1.6f)*u,mm=w>h?w:h;SX=((x0+x1+1)*.5f-s*.5f)*u;SY=-((y0+y1+1)*.5f-s*.5f)*u;Zo=2.24f*.925f/mm;}else Zo=z0;}else Zo=-Zo;
GBF=calloc(S*S*8,4);
 #pragma omp parallel for schedule(dynamic,2)
 for(int j=0;j<S;j++)for(int i=0;i<S;i++)A1=a1,px(S,i,j,o+(j*S+i)*4,le+j*S+i);
 char nn[120];sprintf(nn,"cru/%s.rgba",F[0]);FILE*f=fopen(nn,"wb");fwrite(o,4,S*S,f);fclose(f);sprintf(nn,"cru/%s.luz",F[0]);f=fopen(nn,"wb");fwrite(le,1,S*S,f);fclose(f);sprintf(nn,"cru/%s.gb",F[0]);f=fopen(nn,"wb");fwrite(GBF,32,S*S,f);fclose(f);free(GBF);GBF=0;f=0;sprintf(nn,"cru/%s.mat",F[0]);f=fopen(nn,"wb");for(int i=0;i<NMAT;i++)fwrite(&MT[i].c,4,3,f);fclose(f);free(o);free(le);}return 0;}
