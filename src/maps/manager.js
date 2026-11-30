import { buildWorld } from './world-builder.js';

export const journeys = [
  ['01','Khu phố thân quen'],['02','Bờ biển xanh'],['03','Rừng trúc bí mật'],
  ['04','Công viên hoa anh đào'],['05','Sa mạc đồng hồ'],['06','Núi tuyết trắng'],
  ['07','Lễ hội đèn lồng'],['08','Vườn kẹo ngọt'],['09','Đảo trên mây'],
  ['10','Thành phố tương lai'],['11','Rừng nấm phát sáng'],['12','Thung lũng khủng long'],
  ['13','Đảo cướp biển'],['14','Thành phố dưới biển'],['15','Vườn treo kỳ diệu'],
  ['16','Thung lũng hóa thạch'],['17','Đường tàu miền quê'],['18','Cánh đồng hướng dương'],
  ['19','Làng lá mùa thu'],['20','Trạm thám hiểm Mặt Trăng'],['21','Khu phố đêm lung linh']
].map(([id,title])=>({id,title}));

export async function loadJourney(id, THREE, scene) {
  const { default: config } = await import(`./journeys/${id}.js`);
  return { config, world: buildWorld(THREE, scene, config) };
}

export function disposeWorld(THREE, world) {
  if (!world) return;
  world.group.traverse(object => {
    if (!object.isMesh) return;
    object.geometry?.dispose();
    if (Array.isArray(object.material)) object.material.forEach(material=>material.dispose());
    else object.material?.dispose();
  });
  world.group.parent?.remove(world.group);
}
