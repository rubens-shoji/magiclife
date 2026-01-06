// Ionic Starter App

// angular.module is a global place for creating, registering and retrieving Angular modules
// 'starter' is the name of this angular module example (also set in a <body> attribute in index.html)
// the 2nd parameter is an array of 'requires'
angular.module('magicLife')

.controller('magicController' , magicController);

function magicController()
{
  var vm = this;
  vm.pontos1 = 20;
  vm.pontos2 = 20;

  vm.somar = somar;
  vm.diminuir = diminuir;
  vm.resetar = resetar;

  function resetar()
  {
    vm.pontos1 = 20;
    vm.pontos2 = 20;
  }

  function somar(p) {
    if (p == 1) {
      if(vm.pontos1 <= 19)
      vm.pontos1++;
    } else {
      if(vm.pontos2 <= 19)
      vm.pontos2++;
    }
  }

  function diminuir(p) {
    if (p == 1) {
      if(vm.pontos1 >= 2){
        vm.pontos1--;
      } else {
        alert('Player 1 Perdeu!')
      }
    } else {
      if(vm.pontos2 >= 2){
        vm.pontos2--;
      } else {
        alert('Player 2 Perdeu!')
      }
    }
  }

}
