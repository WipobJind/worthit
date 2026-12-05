// made by scripts/build-app-data.mjs, don't edit by hand

import type { ImageSourcePropType } from 'react-native';

const images: Record<string, ImageSourcePropType> = {
  '8850329101290': require('../assets/products/8850329101290.jpg'),
  '8850554151022': require('../assets/products/8850554151022.jpg'),
  '8850554152111': require('../assets/products/8850554152111.jpg'),
  '8850554827637': require('../assets/products/8850554827637.jpg'),
  '8850653180626': require('../assets/products/8850653180626.jpg'),
  '8850653180633': require('../assets/products/8850653180633.jpg'),
  '8850653197303': require('../assets/products/8850653197303.jpg'),
  '8850653671476': require('../assets/products/8850653671476.jpg'),
  '8850653797190': require('../assets/products/8850653797190.jpg'),
  '8851351380783': require('../assets/products/8851351380783.jpg'),
  '8851351382374': require('../assets/products/8851351382374.jpg'),
  '8858684507320': require('../assets/products/8858684507320.jpg'),
  '8858684511839': require('../assets/products/8858684511839.jpg'),
  '8858684518470': require('../assets/products/8858684518470.jpg'),
  '8858684518647': require('../assets/products/8858684518647.jpg'),
  '8858684519033': require('../assets/products/8858684519033.jpg'),
  '8858684519071': require('../assets/products/8858684519071.jpg'),
  '8858684525614': require('../assets/products/8858684525614.jpg'),
  '8858684526871': require('../assets/products/8858684526871.jpg'),
  '8858684527229': require('../assets/products/8858684527229.jpg'),
  '8858684527977': require('../assets/products/8858684527977.jpg'),
  '8858684529148': require('../assets/products/8858684529148.jpg'),
  '8859098701601': require('../assets/products/8859098701601.jpg'),
  '8859098701656': require('../assets/products/8859098701656.jpg'),
  '8859098701779': require('../assets/products/8859098701779.jpg'),
  '8859205300888': require('../assets/products/8859205300888.jpg'),
  '8859473101422': require('../assets/products/8859473101422.jpg'),
  '8859488111140': require('../assets/products/8859488111140.jpg'),
  '8859622222053': require('../assets/products/8859622222053.jpg'),
  '9415007060185': require('../assets/products/9415007060185.jpg'),
};

// front picture for a barcode, or undefined if we don't have one
export function getProductImage(barcode: string): ImageSourcePropType | undefined {
  return images[barcode];
}
